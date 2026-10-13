import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchPrescriptions, selectPrescription } from '../store/prescriptionsSlice';
import { useAppTheme } from '../theme/ThemeContext';
import { useTranslation } from '../localization';
import { Prescription } from '../api/types';
import { AccessibleText } from '../components/common/AccessibleText';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { RootStackParamList } from '../navigation/types';
import { PrescriptionSkeleton } from '../components/common/Skeletons';
import { AccessibleTouchable } from '../components/common/AccessibleTouchable';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const PrescriptionsScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const { colors, spacing, radii } = useAppTheme();
  const { t } = useTranslation();

  const { prescriptions, status, error } = useAppSelector((state) => state.prescriptions);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchPrescriptions());
  }, [dispatch]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchPrescriptions());
    setRefreshing(false);
  };

  const handleOpenDetail = (prescription: Prescription) => {
    dispatch(selectPrescription(prescription));
    navigation.navigate('PrescriptionDetail', { prescription });
  };

  const renderItem = ({ item }: { item: Prescription }) => (
    <AccessibleTouchable
      onPress={() => handleOpenDetail(item)}
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderRadius: radii.xl,
          borderColor: colors.border,
          padding: spacing.lg,
          marginBottom: spacing.md,
        },
      ]}
    >
      <View style={styles.topRow}>
        <View style={[styles.whatsAppBadge, { backgroundColor: colors.whatsAppLight }]}>
          <Ionicons name="logo-whatsapp" size={16} color={colors.whatsApp} />
          <AccessibleText variant="caption" weight="700" color={colors.whatsApp} style={{ marginLeft: 6 }}>
            {t.prescriptions.whatsAppSynced}
          </AccessibleText>
        </View>
        <AccessibleText variant="caption" color={colors.textSecondary}>
          {item.issuedAt}
        </AccessibleText>
      </View>

      <AccessibleText variant="h3" weight="800" style={{ marginTop: spacing.sm }}>
        {item.doctorName}
      </AccessibleText>
      {item.doctorSpecialty ? (
        <AccessibleText variant="caption" color={colors.primary} weight="600">
          {item.doctorSpecialty}
        </AccessibleText>
      ) : null}
      <AccessibleText variant="bodySm" color={colors.textSecondary} numberOfLines={2} style={{ marginTop: 4 }}>
        {item.clinicName}
      </AccessibleText>

      {item.diagnosis ? (
        <View
          style={[
            styles.diagnosisBox,
            {
              backgroundColor: colors.primaryLight,
              borderRadius: radii.md,
              padding: spacing.sm,
              marginTop: spacing.sm,
            },
          ]}
        >
          <AccessibleText variant="caption" weight="600" color={colors.primary}>
            {item.diagnosis}
          </AccessibleText>
        </View>
      ) : null}

      <View style={[styles.cardFooter, { marginTop: spacing.sm }]}>
        <AccessibleText variant="caption" weight="600" color={colors.textSecondary}>
          {item.medicines.length} {t.prescriptions.dailySchedule}
        </AccessibleText>
        <View style={styles.arrowRow}>
          <AccessibleText variant="bodySm" weight="700" color={colors.primary}>
            {t.prescriptions.open}
          </AccessibleText>
          <Ionicons name="chevron-forward" size={18} color={colors.primary} />
        </View>
      </View>
    </AccessibleTouchable>
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title={t.prescriptions.title}
        subtitle={t.prescriptions.subtitle}
      />

      {status === 'loading' && prescriptions.length === 0 ? (
        <PrescriptionSkeleton />
      ) : error ? (
        <ErrorState title={t.common.error} message={error} onRetry={handleRefresh} />
      ) : prescriptions.length === 0 ? (
        <EmptyState
          icon="document-text-outline"
          title={t.prescriptions.noRxTitle}
          description={t.prescriptions.noRxDesc}
        />
      ) : (
        <FlatList
          data={prescriptions}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xxl }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={colors.primary} />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  card: { borderWidth: 1 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  whatsAppBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  diagnosisBox: { width: '100%' },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  arrowRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
});
