import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Medicine, MedicineTiming, Prescription } from '../../api/types';
import { useAppTheme } from '../../theme/ThemeContext';
import { useAppDispatch, useAppSelector } from '../../store';
import { useTranslation } from '../../localization';
import {
  getDoseStorageKey,
  toggleDoseTakenAsync,
} from '../../store/prescriptionsSlice';
import { AccessibleText } from '../common/AccessibleText';
import { Badge } from '../common/Badge';
import { AccessibleTouchable } from '../common/AccessibleTouchable';

export interface DoseTimelineCardProps {
  prescription: Prescription;
  timing: MedicineTiming;
  medicines: Medicine[];
  todayDateStr: string;
}

export const DoseTimelineCard: React.FC<DoseTimelineCardProps> = ({
  prescription,
  timing,
  medicines,
  todayDateStr,
}) => {
  const dispatch = useAppDispatch();
  const { colors, spacing, radii, minTouchTarget } = useAppTheme();
  const { t } = useTranslation();
  const takenDoses = useAppSelector((state) => state.prescriptions.takenDoses);

  if (medicines.length === 0) return null;

  const getTimingConfig = () => {
    switch (timing) {
      case 'morning':
        return {
          title: `${t.prescriptions.morning} Dose`,
          timeSubtitle: 'Around 08:30 AM (Post-Breakfast)',
          icon: 'sunny',
          iconColor: '#EA580C',
          bgColor: '#FFF7ED',
          badgeText: t.prescriptions.morning,
        };
      case 'afternoon':
        return {
          title: `${t.prescriptions.afternoon} Dose`,
          timeSubtitle: 'Around 01:30 PM (Post-Lunch)',
          icon: 'partly-sunny',
          iconColor: '#D97706',
          bgColor: '#FEF3C7',
          badgeText: t.prescriptions.afternoon,
        };
      case 'night':
        return {
          title: `${t.prescriptions.night} Dose`,
          timeSubtitle: 'Around 09:30 PM (Before Bed)',
          icon: 'moon',
          iconColor: '#4F46E5',
          bgColor: '#EEF2FF',
          badgeText: t.prescriptions.night,
        };
    }
  };

  const config = getTimingConfig();

  const handleToggle = (med: Medicine) => {
    dispatch(
      toggleDoseTakenAsync({
        date: todayDateStr,
        prescriptionId: prescription.id,
        medicineId: med.id,
        timing,
      })
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderRadius: radii.xl,
          borderColor: colors.border,
          borderWidth: 1,
          marginBottom: spacing.md,
          overflow: 'hidden',
        },
      ]}
    >
      <View
        style={[
          styles.headerStrip,
          {
            backgroundColor: config.bgColor,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm + 2,
            borderBottomColor: colors.divider,
            borderBottomWidth: 1,
          },
        ]}
      >
        <Ionicons
          name={config.icon as any}
          size={20}
          color={config.iconColor}
          style={{ marginRight: spacing.sm }}
        />
        <View style={{ flex: 1 }}>
          <AccessibleText variant="body" weight="700" color={colors.textPrimary}>
            {config.title}
          </AccessibleText>
          <AccessibleText variant="caption" color={colors.textSecondary}>
            {config.timeSubtitle}
          </AccessibleText>
        </View>
        <Badge label={config.badgeText} variant="primary" />
      </View>

      <View style={{ padding: spacing.md }}>
        {medicines.map((med, index) => {
          const doseKey = getDoseStorageKey({
            date: todayDateStr,
            prescriptionId: prescription.id,
            medicineId: med.id,
            timing,
          });
          const isTaken = !!takenDoses[doseKey];

          return (
            <View
              key={med.id}
              style={[
                styles.medicineRow,
                {
                  borderBottomColor: colors.divider,
                  borderBottomWidth: index === medicines.length - 1 ? 0 : 1,
                  paddingVertical: spacing.sm,
                },
              ]}
            >
              <View style={{ flex: 1, marginRight: spacing.md }}>
                <AccessibleText
                  variant="body"
                  weight="700"
                  style={{
                    textDecorationLine: isTaken ? 'line-through' : 'none',
                    color: isTaken ? colors.textSecondary : colors.textPrimary,
                  }}
                >
                  {med.name}
                </AccessibleText>
                <AccessibleText
                  variant="bodySm"
                  weight="600"
                  color={colors.primary}
                  style={{ marginTop: 2 }}
                >
                  {med.dose}
                </AccessibleText>
                {med.instructions && (
                  <AccessibleText
                    variant="caption"
                    color={colors.textSecondary}
                    style={{ marginTop: 2 }}
                  >
                    💡 {med.instructions}
                  </AccessibleText>
                )}
                <AccessibleText
                  variant="caption"
                  color={colors.textSecondary}
                  style={{ marginTop: 2 }}
                >
                  Duration: {med.days} days
                </AccessibleText>
              </View>

              <AccessibleTouchable
                onPress={() => handleToggle(med)}
                style={[
                  styles.takenButton,
                  {
                    backgroundColor: isTaken ? '#DCFCE7' : colors.surface,
                    borderColor: isTaken ? '#22C55E' : colors.border,
                    borderRadius: radii.md,
                    paddingHorizontal: spacing.sm + 2,
                    minHeight: minTouchTarget,
                  },
                ]}
              >
                <Ionicons
                  name={isTaken ? 'checkmark-circle' : 'ellipse-outline'}
                  size={22}
                  color={isTaken ? '#16A34A' : colors.textSecondary}
                />
                <AccessibleText
                  variant="caption"
                  weight="700"
                  color={isTaken ? '#15803D' : colors.textSecondary}
                  style={{ marginTop: 2 }}
                >
                  {isTaken ? t.prescriptions.takenCheck : t.prescriptions.markTaken}
                </AccessibleText>
              </AccessibleTouchable>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  headerStrip: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  medicineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  takenButton: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 80,
  },
});
