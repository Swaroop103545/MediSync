import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchBookings, cancelBooking } from '../store/bookingsSlice';
import { useAppTheme } from '../theme/ThemeContext';
import { useTranslation } from '../localization';
import { Booking, Doctor } from '../api/types';
import { AccessibleText } from '../components/common/AccessibleText';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { Badge } from '../components/common/Badge';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { Button } from '../components/common/Button';
import { AccessibleTouchable } from '../components/common/AccessibleTouchable';
import { SlotBottomSheet } from '../components/booking/SlotBottomSheet';
import { BookingSuccessModal } from '../components/booking/BookingSuccessModal';

export const BookingsScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const { colors, spacing, radii } = useAppTheme();
  const { t } = useTranslation();

  const { bookings, error, latestConfirmedBooking } = useAppSelector((state) => state.bookings);
  const doctors = useAppSelector((state) => state.doctors.doctors);
  const [refreshing, setRefreshing] = useState(false);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [successModalVisible, setSuccessModalVisible] = useState(false);

  useEffect(() => {
    dispatch(fetchBookings());
  }, [dispatch]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchBookings());
    setRefreshing(false);
  };

  const handleOpenBooking = () => {
    if (doctors.length > 0) {
      setSelectedDoctor(doctors[0]);
      setSheetVisible(true);
    } else {
      (navigation as { navigate: (s: string) => void }).navigate('home');
    }
  };

  const handleCancel = (bookingId: string) => {
    Alert.alert(t.bookings.cancelConfirmTitle, t.bookings.cancelConfirmMsg, [
      { text: t.bookings.keep, style: 'cancel' },
      { text: t.bookings.cancelVisit, style: 'destructive', onPress: () => dispatch(cancelBooking(bookingId)) },
    ]);
  };

  const renderBookingCard = ({ item }: { item: Booking }) => {
    const isCancelled = item.status === 'cancelled';
    return (
      <View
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
        <View style={styles.cardHeader}>
          <View style={{ flex: 1 }}>
            <AccessibleText variant="bodyLg" weight="800">
              {item.doctorName}
            </AccessibleText>
            <AccessibleText variant="caption" color={colors.primary} weight="600">
              {item.specialty}
            </AccessibleText>
          </View>
          <Badge label={isCancelled ? t.bookings.cancelled : t.bookings.confirmed} variant={isCancelled ? 'warning' : 'success'} />
        </View>

        <View
          style={[
            styles.infoRow,
            {
              backgroundColor: colors.primaryLight,
              borderRadius: radii.md,
              padding: spacing.sm,
              marginVertical: spacing.sm,
            },
          ]}
        >
          <Ionicons name="calendar-outline" size={18} color={colors.primary} style={{ marginRight: 8 }} />
          <AccessibleText variant="bodySm" weight="700" color={colors.primary}>
            {item.date} · {item.startsAt}
          </AccessibleText>
        </View>

        <AccessibleText variant="caption" color={colors.textSecondary}>
          {item.clinicName}
        </AccessibleText>
        <AccessibleText variant="caption" color={colors.textSecondary} style={{ marginTop: 4 }}>
          Fee ₹{item.feeInr} · {t.bookings.payAtClinic}
        </AccessibleText>

        {!isCancelled ? (
          <AccessibleTouchable
            onPress={() => handleCancel(item.id)}
            style={[
              styles.cancelBtn,
              {
                borderColor: colors.border,
                borderRadius: radii.md,
                marginTop: spacing.md,
                alignSelf: 'flex-start',
                paddingHorizontal: spacing.md,
                minHeight: 44,
              },
            ]}
          >
            <AccessibleText variant="bodySm" weight="600" color={colors.error}>
              {t.bookings.cancelVisit}
            </AccessibleText>
          </AccessibleTouchable>
        ) : null}
      </View>
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title={t.bookings.title}
        subtitle={t.bookings.subtitle}
        rightAccessory={<Button title={t.bookings.newVisit} size="sm" onPress={handleOpenBooking} variant="primary" />}
      />

      {error ? (
        <ErrorState title={t.bookings.couldNotLoad} message={error} onRetry={handleRefresh} />
      ) : bookings.length === 0 ? (
        <EmptyState
          icon="calendar-outline"
          title={t.bookings.noVisitsTitle}
          description={t.bookings.noVisitsDesc}
          actionTitle={t.bookings.bookDoctorAction}
          onAction={handleOpenBooking}
        />
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          renderItem={renderBookingCard}
          contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xxl }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={colors.primary} />
          }
        />
      )}

      <SlotBottomSheet
        visible={sheetVisible}
        doctor={selectedDoctor}
        onClose={() => setSheetVisible(false)}
        onBookingSuccess={() => {
          setSheetVisible(false);
          setSuccessModalVisible(true);
        }}
      />

      <BookingSuccessModal
        visible={successModalVisible}
        booking={latestConfirmedBooking}
        onDismiss={() => setSuccessModalVisible(false)}
        onViewBookings={() => setSuccessModalVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  card: { borderWidth: 1 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  cancelBtn: {
    borderWidth: 1,
    justifyContent: 'center',
    paddingVertical: 10,
  },
});
