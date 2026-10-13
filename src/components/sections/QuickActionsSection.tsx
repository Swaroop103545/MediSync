import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { QuickActionItem } from '../../api/types';
import { useAppTheme, FullAppTheme } from '../../theme/ThemeContext';
import { useTranslation } from '../../localization';
import { AccessibleTouchable } from '../common/AccessibleTouchable';
import { AccessibleText } from '../common/AccessibleText';

export interface QuickActionsSectionProps {
  items: QuickActionItem[];
  onActionPress?: (action: QuickActionItem) => void;
}

const tileColors = (
  colors: FullAppTheme['colors'],
  variant?: 'mint' | 'peach' | 'cyan'
): { bg: string; icon: string } => {
  switch (variant) {
    case 'peach':
      return { bg: colors.tilePeach, icon: colors.tilePeachIcon };
    case 'cyan':
      return { bg: colors.tileCyan, icon: colors.tileCyanIcon };
    case 'mint':
    default:
      return { bg: colors.tileMint, icon: colors.tileMintIcon };
  }
};

export const QuickActionsSection: React.FC<QuickActionsSectionProps> = ({
  items,
  onActionPress,
}) => {
  const { colors, spacing, radii, minTouchTarget } = useAppTheme();
  const { t } = useTranslation();

  const getLocalizedLabel = (action: QuickActionItem): string => {
    switch (action.id) {
      case 'qa-1':
        return t.quick.bookDoctor;
      case 'qa-2':
        return t.quick.rxRefill;
      case 'qa-3':
        return t.quick.reminders;
      case 'qa-4':
        return t.quick.family;
      default:
        return action.label;
    }
  };

  return (
    <View style={[styles.outerContainer, { paddingHorizontal: spacing.md }]}>
      <View
        style={[
          styles.cardContainer,
          {
            backgroundColor: colors.surface,
            borderRadius: radii.xl,
            paddingVertical: spacing.md,
            paddingHorizontal: spacing.sm,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.actionsRow}>
          {items.map((action) => {
            const { bg, icon } = tileColors(colors, action.bgVariant);
            const localizedLabel = getLocalizedLabel(action);

            return (
              <AccessibleTouchable
                key={action.id}
                onPress={() => onActionPress?.(action)}
                style={styles.actionItem}
              >
                <View style={styles.iconContainerWrapper}>
                  {action.badge ? (
                    <View
                      style={[
                        styles.badgePill,
                        {
                          backgroundColor:
                            action.badgeVariant === 'orange' ? colors.warning : colors.primary,
                        },
                      ]}
                    >
                      <AccessibleText variant="caption" weight="800" color={colors.onPrimary} style={styles.badgeText}>
                        {action.badge}
                      </AccessibleText>
                    </View>
                  ) : null}

                  <View
                    style={[
                      styles.iconBox,
                      {
                        backgroundColor: bg,
                        borderRadius: radii.lg,
                        minWidth: minTouchTarget + 4,
                        minHeight: minTouchTarget + 4,
                      },
                    ]}
                  >
                    <Ionicons name={(action.icon as keyof typeof Ionicons.glyphMap) || 'calendar'} size={26} color={icon} />
                  </View>
                </View>

                <AccessibleText variant="bodySm" weight="700" color={colors.textPrimary} style={styles.label} numberOfLines={2}>
                  {localizedLabel}
                </AccessibleText>

                <AccessibleText variant="caption" color={colors.textSecondary} style={styles.subtitle} numberOfLines={1}>
                  {action.subtitle}
                </AccessibleText>
              </AccessibleTouchable>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    width: '100%',
  },
  cardContainer: {
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  actionItem: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  iconContainerWrapper: {
    position: 'relative',
    marginBottom: 10,
  },
  badgePill: {
    position: 'absolute',
    top: -8,
    alignSelf: 'center',
    zIndex: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 9,
    lineHeight: 12,
  },
  iconBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 2,
  },
});
