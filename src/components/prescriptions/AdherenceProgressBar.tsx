import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/ThemeContext';
import { AccessibleText } from '../common/AccessibleText';
import { useTranslation } from '../../localization';

export interface AdherenceProgressBarProps {
  totalDoses: number;
  takenDoses: number;
}

export const AdherenceProgressBar: React.FC<AdherenceProgressBarProps> = ({
  totalDoses,
  takenDoses,
}) => {
  const { colors, spacing, radii } = useAppTheme();
  const { language } = useTranslation();
  const percentage = totalDoses > 0 ? Math.round((takenDoses / totalDoses) * 100) : 0;
  const isAllDone = percentage === 100 && totalDoses > 0;

  const scheduleHeading =
    language === 'te'
      ? 'ఈ రోజు మందుల షెడ్యూల్'
      : language === 'hi'
      ? 'आज की दवा समय सारिणी'
      : "Today's Medicine Schedule";

  const percentLabel =
    language === 'te'
      ? `${percentage}% పూర్తయింది`
      : language === 'hi'
      ? `${percentage}% पूरा हुआ`
      : `${percentage}% Done`;

  const progressDetail =
    language === 'te'
      ? `ఈ రోజు ${totalDoses} మోతాదులలో ${takenDoses} పూర్తయ్యాయి.`
      : language === 'hi'
      ? `आज की ${totalDoses} में से ${takenDoses} खुराकें पूरी हुईं।`
      : `${takenDoses} of ${totalDoses} doses marked as taken for today.`;

  const allCompletedBadge =
    language === 'te'
      ? ' 🌟 రోజువారీ మందులన్నీ పూర్తయ్యాయి!'
      : language === 'hi'
      ? ' 🌟 आज की सभी दवाएं पूरी हुईं!'
      : ' 🌟 All daily medicines completed!';

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isAllDone ? '#ECFDF5' : colors.surface,
          borderColor: isAllDone ? '#6EE7B7' : colors.border,
          borderRadius: radii.lg,
          padding: spacing.md,
          borderWidth: 1,
        },
      ]}
    >
      <View style={styles.topRow}>
        <View style={styles.labelRow}>
          <Ionicons
            name={isAllDone ? 'checkmark-done-circle' : 'alarm-outline'}
            size={20}
            color={isAllDone ? '#059669' : colors.primary}
            style={{ marginRight: 6 }}
          />
          <AccessibleText variant="body" weight="700">
            {scheduleHeading}
          </AccessibleText>
        </View>
        <AccessibleText
          variant="body"
          weight="800"
          color={isAllDone ? '#059669' : colors.primary}
        >
          {percentLabel}
        </AccessibleText>
      </View>

      <View
        style={[
          styles.track,
          {
            backgroundColor: colors.divider,
            borderRadius: radii.full,
            marginVertical: spacing.sm,
          },
        ]}
      >
        <View
          style={[
            styles.fill,
            {
              width: `${percentage}%`,
              backgroundColor: isAllDone ? '#10B981' : colors.primary,
              borderRadius: radii.full,
            },
          ]}
        />
      </View>

      <AccessibleText variant="caption" color={colors.textSecondary}>
        {progressDetail}
        {isAllDone && allCompletedBadge}
      </AccessibleText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  track: {
    height: 8,
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
