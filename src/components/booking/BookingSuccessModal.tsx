import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Booking } from '../../api/types';
import { useAppTheme } from '../../theme/ThemeContext';
import { AccessibleText } from '../common/AccessibleText';
import { Button } from '../common/Button';

import { useTranslation } from '../../localization';

export interface BookingSuccessModalProps {
  visible: boolean;
  booking: Booking | null;
  onDismiss: () => void;
  onViewBookings: () => void;
}

export const BookingSuccessModal: React.FC<BookingSuccessModalProps> = ({
  visible,
  booking,
  onDismiss,
  onViewBookings,
}) => {
  const { colors, spacing, radii } = useAppTheme();
  const { t, language } = useTranslation();
  const scaleAnim = useRef(new Animated.Value(0.4)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      scaleAnim.setValue(0.4);
      opacityAnim.setValue(0);
    }
  }, [visible, scaleAnim, opacityAnim]);

  if (!visible || !booking) return null;

  const doctorLabel = language === 'te' ? 'వైద్యులు' : language === 'hi' ? 'डॉक्टर' : 'Doctor';
  const dateTimeLabel = language === 'te' ? 'తేదీ & సమయం' : language === 'hi' ? 'तारीख व समय' : 'Date & Time';
  const clinicLabel = language === 'te' ? 'క్లినిక్ చిరునామా' : language === 'hi' ? 'क्लिनिक स्थान' : 'Clinic Location';
  const instantVerifyLabel =
    language === 'te'
      ? 'టాప్జా క్లినిక్ గేట్‌వే ద్వారా తక్షణ ధృవీకరణ'
      : language === 'hi'
      ? 'टैपज़ा क्लिनिक गेटवे द्वारा तत्काल सत्यापन'
      : 'Instant verification via Tapza Clinic Gateway';
  const whatsappMsg =
    language === 'te'
      ? 'ప్రిస్క్రిప్షన్ & టోకెన్ మీ వాట్సాప్ నంబర్‌కు పంపబడింది'
      : language === 'hi'
      ? 'पर्चा और टोकन आपके व्हाट्सएप नंबर पर भेजा गया'
      : 'Prescription & token sent to your WhatsApp number';

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onDismiss}
    >
      <View style={styles.backdrop}>
        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: radii.xl,
              padding: spacing.xl,
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
            },
          ]}
        >
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: '#DCFCE7',
                borderRadius: radii.full,
                marginBottom: spacing.md,
              },
            ]}
          >
            <Ionicons name="checkmark-circle" size={54} color="#16A34A" />
          </View>

          <AccessibleText variant="h2" weight="800" align="center">
            {t.bookingSheet.successTitle}
          </AccessibleText>
          <AccessibleText
            variant="bodySm"
            align="center"
            color={colors.textSecondary}
            style={{ marginTop: 4, marginBottom: spacing.lg }}
          >
            {instantVerifyLabel}
          </AccessibleText>

          <View
            style={[
              styles.ticketBox,
              {
                backgroundColor: colors.primaryLight,
                borderColor: colors.border,
                borderRadius: radii.lg,
                padding: spacing.md,
                marginBottom: spacing.md,
              },
            ]}
          >
            <View style={styles.ticketRow}>
              <AccessibleText variant="caption" color={colors.textSecondary}>
                {doctorLabel}
              </AccessibleText>
              <AccessibleText variant="body" weight="700">
                {booking.doctorName}
              </AccessibleText>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border, marginVertical: spacing.xs }]} />

            <View style={styles.ticketRow}>
              <AccessibleText variant="caption" color={colors.textSecondary}>
                {dateTimeLabel}
              </AccessibleText>
              <AccessibleText variant="bodySm" weight="700" color={colors.primary}>
                {booking.date} • {booking.startsAt}
              </AccessibleText>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border, marginVertical: spacing.xs }]} />

            <View style={styles.ticketRow}>
              <AccessibleText variant="caption" color={colors.textSecondary}>
                {clinicLabel}
              </AccessibleText>
              <AccessibleText variant="caption" weight="600" color={colors.textPrimary} style={{ flex: 1, textAlign: 'right' }}>
                {booking.clinicName}
              </AccessibleText>
            </View>
          </View>

          <View
            style={[
              styles.whatsAppCallout,
              {
                backgroundColor: '#F0FDF4',
                borderRadius: radii.md,
                padding: spacing.sm,
                marginBottom: spacing.lg,
              },
            ]}
          >
            <Ionicons name="logo-whatsapp" size={18} color="#16A34A" style={{ marginRight: 6 }} />
            <AccessibleText variant="caption" weight="600" color="#166534" style={{ flex: 1 }}>
              {whatsappMsg}
            </AccessibleText>
          </View>

          <View style={{ gap: spacing.sm }}>
            <Button
              title={t.bookingSheet.viewBookings}
              variant="primary"
              onPress={onViewBookings}
            />
            <Button
              title={t.bookingSheet.done}
              variant="outline"
              onPress={onDismiss}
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
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
  iconCircle: {
    width: 76,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ticketBox: {
    width: '100%',
    borderWidth: 1,
  },
  ticketRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  divider: {
    height: 1,
  },
  whatsAppCallout: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
});
