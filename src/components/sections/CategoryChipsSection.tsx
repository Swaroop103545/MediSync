import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CategoryChipItem } from '../../api/types';
import { useAppTheme } from '../../theme/ThemeContext';
import { useTranslation } from '../../localization';
import { AccessibleTouchable } from '../common/AccessibleTouchable';
import { AccessibleText } from '../common/AccessibleText';

export interface CategoryChipsSectionProps {
  items: CategoryChipItem[];
  onSelectCategory?: (category: CategoryChipItem) => void;
}

const getCategoryIcon = (iconName: string): keyof typeof Ionicons.glyphMap => {
  switch (iconName) {
    case 'apps':
    case 'grid':
      return 'grid-outline';
    case 'doctor':
    case 'medkit':
      return 'medkit-outline';
    case 'flask':
    case 'lab':
      return 'flask-outline';
    case 'medical':
    case 'pharmacy':
      return 'medical-outline';
    case 'pulse':
    case 'heart':
      return 'pulse-outline';
    case 'shield-checkmark':
    case 'vaccine':
      return 'shield-checkmark-outline';
    case 'walk':
    case 'elderly':
      return 'walk-outline';
    case 'gift':
      return 'gift-outline';
    case 'nutrition':
      return 'nutrition-outline';
    case 'time':
      return 'time-outline';
    default:
      return 'apps-outline';
  }
};

export const CategoryChipsSection: React.FC<CategoryChipsSectionProps> = ({
  items,
  onSelectCategory,
}) => {
  const { colors, spacing, radii, minTouchTarget } = useAppTheme();
  const { t, language } = useTranslation();
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? '');

  const handlePress = (item: CategoryChipItem) => {
    setSelectedId(item.id);
    onSelectCategory?.(item);
  };

  const getLocalizedCategoryLabel = (item: CategoryChipItem): string => {
    if (item.id === 'cat-1') return t.categories.allServices;
    if (item.id === 'cat-2') return t.categories.doctor;
    if (item.id === 'cat-3') return t.categories.lab;
    if (item.id === 'cat-4') return t.categories.pharmacy;
    if (item.id === 'cat-5') return t.categories.vitals;
    if (item.id === 'cat-6') return t.categories.vaccine;
    if (item.id === 'cat-7') return t.categories.elderly;
    return item.label;
  };

  const selectedItem = items.find((it) => it.id === selectedId) ?? items[0];

  const getBadgeColors = (variant?: string, isSelected?: boolean) => {
    if (isSelected) {
      return {
        bg: 'rgba(255, 255, 255, 0.22)',
        text: colors.onPrimary,
      };
    }
    switch (variant) {
      case 'green':
        return {
          bg: colors.success + '18',
          text: colors.success,
        };
      case 'orange':
        return {
          bg: colors.warning + '20',
          text: colors.warning,
        };
      case 'accent':
        return {
          bg: colors.accent + '20',
          text: colors.accent,
        };
      case 'teal':
      default:
        return {
          bg: colors.primaryLight,
          text: colors.primary,
        };
    }
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContainer, { paddingHorizontal: spacing.md }]}
      >
        {items.map((item) => {
          const isSelected = selectedId === item.id;
          const badgeStyle = getBadgeColors(item.badgeVariant, isSelected);
          const displayLabel = getLocalizedCategoryLabel(item);

          return (
            <AccessibleTouchable
              key={item.id}
              onPress={() => handlePress(item)}
              style={[
                styles.chip,
                {
                  backgroundColor: isSelected ? colors.chipSelected : colors.chipUnselected,
                  borderColor: isSelected ? colors.chipSelected : colors.chipBorder,
                  borderRadius: radii.lg,
                  paddingHorizontal: spacing.sm + 2,
                  paddingVertical: spacing.xs + 2,
                  minHeight: minTouchTarget,
                  marginRight: spacing.sm,
                  shadowColor: colors.shadow,
                  shadowOpacity: isSelected ? 0.12 : 0.04,
                  shadowRadius: 6,
                  shadowOffset: { width: 0, height: 2 },
                  elevation: isSelected ? 3 : 1,
                },
              ]}
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={`${displayLabel}, ${item.badge ?? ''}, ${item.subtitle ?? ''}`}
            >
              <View style={styles.chipContent}>
                <View
                  style={[
                    styles.iconCircle,
                    {
                      backgroundColor: isSelected
                        ? 'rgba(255, 255, 255, 0.2)'
                        : colors.primaryLight,
                      borderRadius: radii.full,
                    },
                  ]}
                >
                  <Ionicons
                    name={getCategoryIcon(item.icon)}
                    size={16}
                    color={isSelected ? colors.onPrimary : colors.primary}
                  />
                </View>

                <View style={styles.textColumn}>
                  <View style={styles.labelRow}>
                    <AccessibleText
                      variant="bodySm"
                      weight={isSelected ? '700' : '600'}
                      color={isSelected ? colors.onPrimary : colors.textPrimary}
                      numberOfLines={1}
                    >
                      {displayLabel}
                    </AccessibleText>

                    {Boolean(item.badge) && (
                      <View
                        style={[
                          styles.badgePill,
                          {
                            backgroundColor: badgeStyle.bg,
                            borderRadius: radii.full,
                          },
                        ]}
                      >
                        <AccessibleText
                          variant="caption"
                          weight="700"
                          color={badgeStyle.text}
                          style={styles.badgeText}
                        >
                          {item.badge}
                        </AccessibleText>
                      </View>
                    )}
                  </View>

                  {(Boolean(item.subtitle) || Boolean(item.highlight)) && (
                    <View style={styles.subtextRow}>
                      <AccessibleText
                        variant="caption"
                        weight="500"
                        color={isSelected ? colors.onPrimary : colors.textSecondary}
                        numberOfLines={1}
                        style={{ opacity: isSelected ? 0.9 : 0.8 }}
                      >
                        {item.highlight ? `${item.highlight} • ` : ''}
                        {item.subtitle ?? ''}
                      </AccessibleText>
                    </View>
                  )}
                </View>
              </View>
            </AccessibleTouchable>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  scrollContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  chip: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  textColumn: {
    justifyContent: 'center',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgePill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 6,
  },
  badgeText: {
    fontSize: 10,
    lineHeight: 12,
  },
  subtextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 1,
  },
  summaryCard: {
    borderWidth: StyleSheet.hairlineWidth * 1.5,
  },
  summaryTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  summaryBadgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  summaryMetaTag: {
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
});
