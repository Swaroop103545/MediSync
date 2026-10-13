import React, { useEffect, useMemo } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { useAppDispatch, useAppSelector } from '../store';
import {
  getDoseStorageKey,
  loadTakenDosesForDate,
} from '../store/prescriptionsSlice';
import { useAppTheme } from '../theme/ThemeContext';
import { useTranslation } from '../localization';
import { AccessibleText } from '../components/common/AccessibleText';
import { AdherenceProgressBar } from '../components/prescriptions/AdherenceProgressBar';
import { DoseTimelineCard } from '../components/prescriptions/DoseTimelineCard';
import { Button } from '../components/common/Button';
import { AccessibleTouchable } from '../components/common/AccessibleTouchable';

type ScreenRouteProp = RouteProp<RootStackParamList, 'PrescriptionDetail'>;

export const PrescriptionDetailScreen: React.FC = () => {
  const route = useRoute<ScreenRouteProp>();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { colors, spacing, radii } = useAppTheme();
  const { t } = useTranslation();

  const prescription = route.params.prescription;

  // Format today's date YYYY-MM-DD
  const todayDateStr = useMemo(() => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  useEffect(() => {
    dispatch(loadTakenDosesForDate(todayDateStr));
  }, [dispatch, todayDateStr]);

  const takenDoses = useAppSelector((state) => state.prescriptions.takenDoses);

  // Group medicines by morning, afternoon, night
  const morningMeds = useMemo(
    () => prescription.medicines.filter((m) => m.timing.includes('morning')),
    [prescription]
  );
  const afternoonMeds = useMemo(
    () => prescription.medicines.filter((m) => m.timing.includes('afternoon')),
    [prescription]
  );
  const nightMeds = useMemo(
    () => prescription.medicines.filter((m) => m.timing.includes('night')),
    [prescription]
  );

  // Calculate total doses today and how many taken
  const { totalDosesToday, takenDosesToday } = useMemo(() => {
    let total = 0;
    let taken = 0;

    prescription.medicines.forEach((med) => {
      med.timing.forEach((t) => {
        total += 1;
        const key = getDoseStorageKey({
          date: todayDateStr,
          prescriptionId: prescription.id,
          medicineId: med.id,
          timing: t,
        });
        if (takenDoses[key]) {
          taken += 1;
        }
      });
    });

    return { totalDosesToday: total, takenDosesToday: taken };
  }, [prescription, takenDoses, todayDateStr]);

  const handleOrderRefill = () => {
    Alert.alert(
      t.prescriptions.whatsappDeliveryTitle,
      t.prescriptions.whatsappDeliveryMsg,
      [{ text: t.common.ok }]
    );
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={[styles.topBar, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <AccessibleTouchable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </AccessibleTouchable>
        <View style={{ flex: 1, marginLeft: spacing.sm }}>
          <AccessibleText variant="h3" weight="800">
            {t.prescriptions.scheduleTitle}
          </AccessibleText>
          <AccessibleText variant="caption" color={colors.textSecondary}>
            {t.prescriptions.rxNumber} #{prescription.id} • {prescription.doctorName}
          </AccessibleText>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: spacing.md, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.metaCard,
            {
              backgroundColor: colors.surface,
              borderRadius: radii.xl,
              borderColor: colors.border,
              borderWidth: 1,
              padding: spacing.md,
              marginBottom: spacing.md,
            },
          ]}
        >
          <View style={styles.clinicRow}>
            <Ionicons name="medkit" size={18} color={colors.primary} style={{ marginRight: 6 }} />
            <AccessibleText variant="caption" weight="700" color={colors.primary}>
              {prescription.clinicName}
            </AccessibleText>
          </View>
          <AccessibleText variant="h2" weight="800" style={{ marginTop: 4 }}>
            {prescription.doctorName}
          </AccessibleText>
          {prescription.doctorSpecialty && (
            <AccessibleText variant="caption" color={colors.textSecondary}>
              {prescription.doctorSpecialty}
            </AccessibleText>
          )}

          {prescription.diagnosis && (
            <View
              style={[
                styles.diagnosisPill,
                {
                  backgroundColor: colors.primaryLight,
                  borderRadius: radii.md,
                  padding: spacing.sm,
                  marginTop: spacing.sm,
                },
              ]}
            >
              <AccessibleText variant="caption" weight="700" color={colors.primary}>
                Diagnosis: {prescription.diagnosis}
              </AccessibleText>
            </View>
          )}
        </View>

        <AdherenceProgressBar
          totalDoses={totalDosesToday}
          takenDoses={takenDosesToday}
        />

        <View style={{ marginVertical: spacing.sm }}>
          <AccessibleText variant="h3" weight="800">
            Daily Medicine Schedule
          </AccessibleText>
          <AccessibleText variant="caption" color={colors.textSecondary}>
            Tap "Take Dose" to mark your medicine as completed for today
          </AccessibleText>
        </View>

        <DoseTimelineCard
          prescription={prescription}
          timing="morning"
          medicines={morningMeds}
          todayDateStr={todayDateStr}
        />

        <DoseTimelineCard
          prescription={prescription}
          timing="afternoon"
          medicines={afternoonMeds}
          todayDateStr={todayDateStr}
        />

        <DoseTimelineCard
          prescription={prescription}
          timing="night"
          medicines={nightMeds}
          todayDateStr={todayDateStr}
        />

        <Button
          title="Order Medicines on WhatsApp (2hr Delivery)"
          onPress={handleOrderRefill}
          variant="primary"
          icon={<Ionicons name="logo-whatsapp" size={18} color={colors.onPrimary} />}
          style={{ marginTop: spacing.md }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaCard: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  clinicRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  diagnosisPill: {
    width: '100%',
  },
});
