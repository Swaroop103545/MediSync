import React, { useState, useEffect, useRef } from 'react';
import {
  Modal,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  PanResponder,
  Dimensions,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Doctor, Slot } from '../../api/types';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchSlots, markSlotLocallyBooked } from '../../store/doctorsSlice';
import {
  startOptimisticBooking,
  submitBooking,
  clearBookingState,
} from '../../store/bookingsSlice';
import { useAppTheme } from '../../theme/ThemeContext';
import { AccessibleText } from '../common/AccessibleText';
import { Button } from '../common/Button';
import { DateSelector, generateUpcomingDates } from './DateSelector';
import { AccessibleTouchable } from '../common/AccessibleTouchable';
import { Badge } from '../common/Badge';
import { useTranslation } from '../../localization';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface SlotBottomSheetProps {
  visible: boolean;
  doctor: Doctor | null;
  serviceTitle?: string;
  onClose: () => void;
  onBookingSuccess: () => void;
}

export const SlotBottomSheet: React.FC<SlotBottomSheetProps> = ({
  visible,
  doctor,
  serviceTitle,
  onClose,
  onBookingSuccess,
}) => {
  const dispatch = useAppDispatch();
  const { colors, spacing, radii, minTouchTarget, isFestival } = useAppTheme();
  const { t, language } = useTranslation();

  const dates = React.useMemo(() => generateUpcomingDates(10), []);
  const [selectedDate, setSelectedDate] = useState<string>(dates[0].dateStr);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<'self' | 'family'>('self');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [conflictError, setConflictError] = useState<string | null>(null);

  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

  const slotKey = doctor ? `${doctor.id}_${selectedDate}` : '';
  const slots = useAppSelector((state) => state.doctors.slotsByDate[slotKey] || []);
  const slotsStatus = useAppSelector((state) => state.doctors.slotsStatus);

  // PanResponder for gesture-driven drag-to-dismiss
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => gestureState.dy > 5,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
          translateY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > 120) {
          handleClose();
        } else {
          Animated.spring(translateY, {
            toValue: 0,
            friction: 7,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  useEffect(() => {
    if (visible && doctor) {
      setConflictError(null);
      setSelectedSlot(null);
      setIsSubmitting(false);
      dispatch(fetchSlots({ doctorId: doctor.id, dateStr: selectedDate }));
      Animated.spring(translateY, {
        toValue: 0,
        friction: 8,
        useNativeDriver: true,
      }).start();
    } else {
      translateY.setValue(SCREEN_HEIGHT);
    }
  }, [visible, doctor, selectedDate, dispatch, translateY]);

  const handleClose = () => {
    Animated.timing(translateY, {
      toValue: SCREEN_HEIGHT,
      duration: 240,
      useNativeDriver: true,
    }).start(() => {
      onClose();
    });
  };

  const handleDateChange = (newDate: string) => {
    setSelectedDate(newDate);
    setSelectedSlot(null);
    setConflictError(null);
    if (doctor) {
      dispatch(fetchSlots({ doctorId: doctor.id, dateStr: newDate }));
    }
  };

  const handleConfirmBooking = async () => {
    if (!doctor || !selectedSlot) return;

    setConflictError(null);
    setIsSubmitting(true);

    const bookingPayload = {
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      slotId: selectedSlot.id,
      date: selectedDate,
      startsAt: selectedSlot.startsAt,
      endsAt: selectedSlot.endsAt,
      feeInr: doctor.feeInr,
      clinicName: doctor.clinic || 'Tapza Clinic — Road No. 36, Jubilee Hills, Hyderabad',
    };

    // 1. Optimistic Update dispatched immediately to Redux state
    dispatch(startOptimisticBooking(bookingPayload));

    // 2. Reconcile with mock backend
    try {
      await dispatch(submitBooking(bookingPayload)).unwrap();

      // On successful confirmation:
      dispatch(markSlotLocallyBooked({ key: slotKey, slotId: selectedSlot.id }));
      setIsSubmitting(false);
      handleClose();
      onBookingSuccess();
    } catch (err: any) {
      setIsSubmitting(false);
      const isConflict =
        err?.isConflict ||
        err?.status === 409 ||
        (err?.message && err.message.includes('409'));
      const errorMsg = isConflict
        ? t.bookingSheet.conflictMsg
        : err?.message || t.common.error;

      setConflictError(errorMsg);

      // Refresh slots for this date to update availability
      dispatch(fetchSlots({ doctorId: doctor.id, dateStr: selectedDate }));
      setSelectedSlot(null);
    }
  };

  if (!visible || !doctor) return null;

  const morningSlots = slots.filter((s) => s.startsAt.includes('AM'));
  const eveningSlots = slots.filter((s) => s.startsAt.includes('PM'));

  const bookedLabel =
    language === 'te' ? 'పూర్తయింది' : language === 'hi' ? 'बुक है' : 'Booked';

  const patientDetailsHeading =
    language === 'te'
      ? 'రోగి వివరాలు'
      : language === 'hi'
      ? 'रोगी का विवरण'
      : 'PATIENT DETAILS';

  const dateSubHeading =
    language === 'te'
      ? 'రాబోయే 10 రోజులకు అపాయింట్‌మెంట్‌లు అందుబాటులో ఉన్నాయి'
      : language === 'hi'
      ? 'अगले 10 दिनों के लिए अपॉइंटमेंट उपलब्ध हैं'
      : 'Appointments available for next 10 days';

  const instantConfirmSub =
    language === 'te'
      ? 'తక్షణ నిర్ధారణ • నిరీక్షణ క్యూలు లేవు'
      : language === 'hi'
      ? 'तत्काल पुष्टि • कोई प्रतीक्षा कतार नहीं'
      : 'Instant confirmation • No waiting room queues';

  const checkingScheduleText =
    language === 'te'
      ? 'వైద్యుల షెడ్యూల్‌ను తనిఖీ చేస్తోంది...'
      : language === 'hi'
      ? 'डॉक्टर का शेड्यूल लोड हो रहा है...'
      : 'Checking real-time doctor schedule...';

  const pickOtherDayText =
    language === 'te'
      ? 'దయచేసి పైన ఉన్న వేరే రోజును ఎంచుకోండి'
      : language === 'hi'
      ? 'कृपया ऊपर अन्य तारीख चुनें'
      : 'Please pick an alternative day above';

  const morningHeader =
    language === 'te'
      ? `☀️ ${t.bookingSheet.morning} స్లాట్లు`
      : language === 'hi'
      ? `☀️ ${t.bookingSheet.morning} के स्लॉट`
      : `☀️ ${t.bookingSheet.morning.toUpperCase()} CLINIC SLOTS`;

  const eveningHeader =
    language === 'te'
      ? `🌙 ${t.bookingSheet.evening} స్లాట్లు`
      : language === 'hi'
      ? `🌙 ${t.bookingSheet.evening} के स्लॉट`
      : `🌙 ${t.bookingSheet.evening.toUpperCase()} CLINIC SLOTS`;

  const queuePassLabel =
    language === 'te'
      ? 'టాప్జా కేర్ బుకింగ్ & క్యూ పాస్'
      : language === 'hi'
      ? 'टैपज़ा केयर बुकिंग व कतार पास'
      : 'Tapza Care Booking & Queue Pass';

  const freeLabel =
    language === 'te'
      ? 'ఉచితం (₹0)'
      : language === 'hi'
      ? 'मुफ्त (₹0)'
      : 'FREE (₹0)';

  const paymentModeLabel =
    language === 'te'
      ? 'చెల్లింపు విధానం'
      : language === 'hi'
      ? 'भुगतान प्रकार'
      : 'Payment Mode';

  const payAtClinicLabel =
    language === 'te'
      ? 'క్లినిక్ డెస్క్ వద్ద UPI / నగదు ద్వారా చెల్లించండి'
      : language === 'hi'
      ? 'क्लिनिक डेस्क पर यूपीआई / नकद द्वारा भुगतान करें'
      : 'Pay at Clinic Desk via UPI / Cash';

  const confirmBtnTitle = isSubmitting
    ? t.bookingSheet.confirming
    : selectedSlot
    ? `${t.bookingSheet.confirmVisit} (${selectedSlot.startsAt}) — ₹${doctor.feeInr}`
    : language === 'te'
    ? 'స్లాట్‌ను ఎంచుకోండి'
    : language === 'hi'
    ? 'स्लॉट चुनें'
    : 'Select an Available Slot to Confirm';

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="none"
      onRequestClose={handleClose}
    >
      <View style={styles.backdrop}>
        <TouchableOpacity style={styles.dismissOverlay} onPress={handleClose} />

        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.surface,
              borderTopLeftRadius: radii.xl,
              borderTopRightRadius: radii.xl,
              transform: [{ translateY }],
            },
          ]}
        >
          <View {...panResponder.panHandlers} style={styles.handleContainer}>
            <View
              style={[
                styles.dragHandle,
                { backgroundColor: colors.border, borderRadius: radii.full },
              ]}
            />
          </View>

          <View
            style={[
              styles.doctorCardHeader,
              {
                paddingHorizontal: spacing.lg,
                paddingBottom: spacing.sm,
                borderBottomColor: colors.divider,
                borderBottomWidth: 1,
              },
            ]}
          >
            <Image
              source={{ uri: doctor.photoUrl }}
              style={[
                styles.doctorAvatar,
                { borderRadius: radii.full, borderColor: colors.border, borderWidth: 1 },
              ]}
            />
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              {serviceTitle && (
                <View style={{ marginBottom: 2 }}>
                  <Badge label={`Service: ${serviceTitle}`} variant="accent" />
                </View>
              )}
              <AccessibleText variant="bodyLg" weight="800">
                {doctor.name}
              </AccessibleText>
              <AccessibleText variant="caption" color={colors.primary} weight="600">
                {doctor.specialty}
              </AccessibleText>
              <AccessibleText variant="caption" color={colors.textSecondary} numberOfLines={1}>
                📍 {doctor.clinic || 'Tapza Clinic — Jubilee Hills'}
              </AccessibleText>
            </View>
            <AccessibleTouchable
              onPress={handleClose}
              style={[
                styles.closeCircle,
                { backgroundColor: colors.divider, borderRadius: radii.full },
              ]}
            >
              <Ionicons name="close" size={20} color={colors.textPrimary} />
            </AccessibleTouchable>
          </View>

          {conflictError && (
            <View
              style={[
                styles.errorBanner,
                {
                  backgroundColor: '#FEF2F2',
                  borderColor: '#F87171',
                  marginHorizontal: spacing.lg,
                  marginTop: spacing.sm,
                  borderRadius: radii.md,
                  padding: spacing.md,
                },
              ]}
            >
              <Ionicons name="alert-circle" size={22} color={colors.error} />
              <View style={{ flex: 1, marginLeft: spacing.sm }}>
                <AccessibleText variant="bodySm" weight="700" color={colors.error}>
                  {t.bookingSheet.conflictTitle}
                </AccessibleText>
                <AccessibleText variant="caption" color="#B91C1C">
                  {conflictError}
                </AccessibleText>
              </View>
            </View>
          )}

          <ScrollView
            style={{ maxHeight: SCREEN_HEIGHT * 0.62 }}
            showsVerticalScrollIndicator={false}
          >
            <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.md }}>
              <AccessibleText variant="caption" weight="700" color={colors.textSecondary} style={{ marginBottom: spacing.xs }}>
                {patientDetailsHeading}
              </AccessibleText>
              <View style={styles.patientToggleRow}>
                <TouchableOpacity
                  onPress={() => setSelectedPatient('self')}
                  style={[
                    styles.patientPill,
                    {
                      borderColor: selectedPatient === 'self' ? colors.primary : colors.border,
                      backgroundColor: selectedPatient === 'self' ? colors.primaryLight : 'transparent',
                      borderRadius: radii.md,
                      padding: spacing.sm,
                    },
                  ]}
                >
                  <Ionicons
                    name="person"
                    size={16}
                    color={selectedPatient === 'self' ? colors.primary : colors.textSecondary}
                    style={{ marginRight: 6 }}
                  />
                  <AccessibleText
                    variant="bodySm"
                    weight={selectedPatient === 'self' ? '700' : '500'}
                    color={selectedPatient === 'self' ? colors.primary : colors.textPrimary}
                  >
                    {t.bookingSheet.patientSelf}
                  </AccessibleText>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setSelectedPatient('family')}
                  style={[
                    styles.patientPill,
                    {
                      borderColor: selectedPatient === 'family' ? colors.primary : colors.border,
                      backgroundColor: selectedPatient === 'family' ? colors.primaryLight : 'transparent',
                      borderRadius: radii.md,
                      padding: spacing.sm,
                    },
                  ]}
                >
                  <Ionicons
                    name="people"
                    size={16}
                    color={selectedPatient === 'family' ? colors.primary : colors.textSecondary}
                    style={{ marginRight: 6 }}
                  />
                  <AccessibleText
                    variant="bodySm"
                    weight={selectedPatient === 'family' ? '700' : '500'}
                    color={selectedPatient === 'family' ? colors.primary : colors.textPrimary}
                  >
                    {t.bookingSheet.patientFamily}
                  </AccessibleText>
                </TouchableOpacity>
              </View>
            </View>

            <View style={{ marginVertical: spacing.md }}>
              <View style={{ paddingHorizontal: spacing.lg, marginBottom: spacing.xs }}>
                <AccessibleText variant="bodyLg" weight="700">
                  {t.bookingSheet.selectDate}
                </AccessibleText>
                <AccessibleText variant="caption" color={colors.textSecondary}>
                  {dateSubHeading}
                </AccessibleText>
              </View>
              <DateSelector
                selectedDate={selectedDate}
                onSelectDate={handleDateChange}
              />
            </View>

            <View style={{ paddingHorizontal: spacing.lg, marginBottom: spacing.md }}>
              <AccessibleText variant="bodyLg" weight="700" style={{ marginBottom: spacing.xs }}>
                {t.bookingSheet.availableSlots}
              </AccessibleText>
              <AccessibleText variant="caption" color={colors.textSecondary} style={{ marginBottom: spacing.sm }}>
                {instantConfirmSub}
              </AccessibleText>

              {slotsStatus === 'loading' ? (
                <View style={styles.loadingBox}>
                  <ActivityIndicator size="small" color={colors.primary} />
                  <AccessibleText
                    variant="bodySm"
                    color={colors.textSecondary}
                    style={{ marginLeft: spacing.sm }}
                  >
                    {checkingScheduleText}
                  </AccessibleText>
                </View>
              ) : slots.length === 0 ? (
                <View
                  style={[
                    styles.emptyBox,
                    {
                      backgroundColor: colors.divider,
                      borderRadius: radii.md,
                      padding: spacing.lg,
                    },
                  ]}
                >
                  <Ionicons name="calendar-outline" size={32} color={colors.textSecondary} />
                  <AccessibleText
                    variant="body"
                    weight="600"
                    color={colors.textSecondary}
                    style={{ marginTop: spacing.sm }}
                  >
                    {t.bookingSheet.noSlots}
                  </AccessibleText>
                  <AccessibleText variant="caption" color={colors.textSecondary}>
                    {pickOtherDayText}
                  </AccessibleText>
                </View>
              ) : (
                <View>
                  {morningSlots.length > 0 && (
                    <View style={{ marginBottom: spacing.md }}>
                      <AccessibleText
                        variant="caption"
                        weight="700"
                        color={colors.textSecondary}
                        style={{ marginBottom: spacing.xs }}
                      >
                        {morningHeader}
                      </AccessibleText>
                      <View style={styles.slotGrid}>
                        {morningSlots.map((slot) => {
                          const isSelected = selectedSlot?.id === slot.id;
                          return (
                            <TouchableOpacity
                              key={slot.id}
                              disabled={!slot.available || isSubmitting}
                              onPress={() => {
                                setConflictError(null);
                                setSelectedSlot(slot);
                              }}
                              style={[
                                styles.slotChip,
                                {
                                  backgroundColor: isSelected
                                    ? colors.primary
                                    : slot.available
                                    ? colors.surface
                                    : colors.divider,
                                  borderColor: isSelected
                                    ? colors.primary
                                    : slot.available
                                    ? colors.border
                                    : 'transparent',
                                  borderRadius: radii.md,
                                  minHeight: minTouchTarget,
                                  paddingHorizontal: spacing.md,
                                },
                              ]}
                            >
                              <AccessibleText
                                variant="bodySm"
                                weight={isSelected ? '700' : '600'}
                                color={
                                  isSelected
                                    ? '#FFFFFF'
                                    : slot.available
                                    ? colors.textPrimary
                                    : colors.textSecondary
                                }
                              >
                                {slot.startsAt}
                              </AccessibleText>
                              {!slot.available && (
                                <AccessibleText
                                  variant="caption"
                                  color={colors.textSecondary}
                                  style={{ fontSize: 10 }}
                                >
                                  {bookedLabel}
                                </AccessibleText>
                              )}
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                    </View>
                  )}

                  {eveningSlots.length > 0 && (
                    <View>
                      <AccessibleText
                        variant="caption"
                        weight="700"
                        color={colors.textSecondary}
                        style={{ marginBottom: spacing.xs }}
                      >
                        {eveningHeader}
                      </AccessibleText>
                      <View style={styles.slotGrid}>
                        {eveningSlots.map((slot) => {
                          const isSelected = selectedSlot?.id === slot.id;
                          return (
                            <TouchableOpacity
                              key={slot.id}
                              disabled={!slot.available || isSubmitting}
                              onPress={() => {
                                setConflictError(null);
                                setSelectedSlot(slot);
                              }}
                              style={[
                                styles.slotChip,
                                {
                                  backgroundColor: isSelected
                                    ? colors.primary
                                    : slot.available
                                    ? colors.surface
                                    : colors.divider,
                                  borderColor: isSelected
                                    ? colors.primary
                                    : slot.available
                                    ? colors.border
                                    : 'transparent',
                                  borderRadius: radii.md,
                                  minHeight: minTouchTarget,
                                  paddingHorizontal: spacing.md,
                                },
                              ]}
                            >
                              <AccessibleText
                                variant="bodySm"
                                weight={isSelected ? '700' : '600'}
                                color={
                                  isSelected
                                    ? '#FFFFFF'
                                    : slot.available
                                    ? colors.textPrimary
                                    : colors.textSecondary
                                }
                              >
                                {slot.startsAt}
                              </AccessibleText>
                              {!slot.available && (
                                <AccessibleText
                                  variant="caption"
                                  color={colors.textSecondary}
                                  style={{ fontSize: 10 }}
                                >
                                  {bookedLabel}
                                </AccessibleText>
                              )}
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                    </View>
                  )}
                </View>
              )}
            </View>

            <View
              style={[
                styles.summaryCard,
                {
                  backgroundColor: colors.primaryLight,
                  borderColor: colors.border,
                  borderRadius: radii.lg,
                  marginHorizontal: spacing.lg,
                  padding: spacing.md,
                  marginBottom: spacing.lg,
                },
              ]}
            >
              <View style={styles.summaryRow}>
                <AccessibleText variant="caption" color={colors.textSecondary}>
                  {t.bookingSheet.doctorFee}
                </AccessibleText>
                <AccessibleText variant="bodySm" weight="700">
                  ₹{doctor.feeInr}
                </AccessibleText>
              </View>
              <View style={[styles.summaryRow, { marginTop: 4 }]}>
                <AccessibleText variant="caption" color={colors.textSecondary}>
                  {queuePassLabel}
                </AccessibleText>
                <AccessibleText variant="bodySm" weight="700" color="#16A34A">
                  {freeLabel}
                </AccessibleText>
              </View>
              <View style={[styles.summaryRow, { marginTop: 4 }]}>
                <AccessibleText variant="caption" color={colors.textSecondary}>
                  {paymentModeLabel}
                </AccessibleText>
                <AccessibleText variant="caption" weight="600" color={colors.textPrimary}>
                  {payAtClinicLabel}
                </AccessibleText>
              </View>
            </View>
          </ScrollView>

          <View
            style={[
              styles.footer,
              {
                borderTopColor: colors.border,
                borderTopWidth: 1,
                padding: spacing.lg,
                backgroundColor: colors.surface,
              },
            ]}
          >
            <Button
              title={confirmBtnTitle}
              loading={isSubmitting}
              disabled={!selectedSlot || isSubmitting}
              onPress={handleConfirmBooking}
              variant="primary"
              size="lg"
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  dismissOverlay: {
    flex: 1,
  },
  sheet: {
    maxHeight: '88%',
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  dragHandle: {
    width: 44,
    height: 5,
  },
  doctorCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorAvatar: {
    width: 54,
    height: 54,
  },
  closeCircle: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  patientToggleRow: {
    flexDirection: 'row',
    gap: 10,
  },
  patientPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  loadingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    justifyContent: 'center',
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  slotChip: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryCard: {
    borderWidth: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footer: {
    width: '100%',
  },
});
