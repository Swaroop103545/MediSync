import React from 'react';
import { View, StyleSheet, Image, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ServiceItem } from '../../api/types';
import { useAppTheme } from '../../theme/ThemeContext';
import { useTranslation } from '../../localization';
import { mixColors } from '../../theme/colorUtils';
import { AccessibleTouchable } from '../common/AccessibleTouchable';
import { AccessibleText } from '../common/AccessibleText';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface ServiceGridSectionProps {
  items: ServiceItem[];
  trustBadges?: { label: string; variant: 'orange' | 'green' | 'teal' | 'indigo' }[];
  onSelectService?: (service: ServiceItem) => void;
}

const DEFAULT_TRUST_BADGES: { label: string; variant: 'orange' | 'green' | 'teal' | 'indigo' }[] = [
  { label: '46% OFF', variant: 'orange' },
  { label: '✓ NABL', variant: 'green' },
  { label: '⚡ INSTANT', variant: 'teal' },
  { label: '📳 Online', variant: 'indigo' },
];

export const ServiceGridSection: React.FC<ServiceGridSectionProps> = ({
  items,
  trustBadges = DEFAULT_TRUST_BADGES,
  onSelectService,
}) => {
  const { colors, spacing, radii } = useAppTheme();
  const { t } = useTranslation();
  const cardWidth = (SCREEN_WIDTH - spacing.md * 2 - spacing.sm) / 2;

  const getBadgeStyle = (variant: 'orange' | 'green' | 'teal' | 'indigo') => {
    switch (variant) {
      case 'orange':
        return { bg: mixColors(colors.background, colors.warning, 0.22), text: colors.warning };
      case 'green':
        return { bg: colors.primaryLight, text: colors.primary };
      case 'teal':
        return { bg: mixColors(colors.background, colors.accent, 0.2), text: colors.accent };
      case 'indigo':
      default:
        return { bg: mixColors(colors.background, colors.secondary, 0.18), text: colors.secondary };
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.trustStrip, { paddingHorizontal: spacing.md, marginBottom: spacing.md }]}>
        {trustBadges.map((badge, idx) => {
          const { bg, text } = getBadgeStyle(badge.variant);
          return (
            <View
              key={idx}
              style={[styles.trustBadge, { backgroundColor: bg, borderRadius: radii.full }]}
            >
              <AccessibleText variant="caption" weight="700" color={text}>
                {badge.label}
              </AccessibleText>
            </View>
          );
        })}
      </View>

      <View style={[styles.grid, { paddingHorizontal: spacing.md }]}>
        {items.map((service) => (
          <AccessibleTouchable
            key={service.id}
            onPress={() => onSelectService?.(service)}
            style={[
              styles.card,
              {
                width: cardWidth,
                backgroundColor: colors.surface,
                borderRadius: radii.lg,
                borderColor: colors.border,
                marginBottom: spacing.md,
              },
            ]}
          >
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: service.image }}
                style={[styles.image, { borderTopLeftRadius: radii.lg, borderTopRightRadius: radii.lg }]}
                resizeMode="cover"
              />
              {service.badge ? (
                <View style={[styles.badgePosition, { top: spacing.xs, left: spacing.xs }]}>
                  <Badge label={service.badge} variant="warning" />
                </View>
              ) : null}
            </View>

            <View style={[styles.cardBody, { padding: spacing.sm }]}>
              <AccessibleText variant="bodySm" weight="700" numberOfLines={2} style={{ minHeight: 40 }}>
                {service.name}
              </AccessibleText>

              {service.duration ? (
                <View style={[styles.durationRow, { marginVertical: spacing.xs }]}>
                  <Ionicons name="flash-outline" size={13} color={colors.accent} />
                  <AccessibleText variant="caption" color={colors.textSecondary} style={{ marginLeft: 4 }} numberOfLines={1}>
                    {service.duration}
                  </AccessibleText>
                </View>
              ) : null}

              <View style={styles.priceRow}>
                <AccessibleText variant="bodyLg" weight="800" color={colors.textPrimary}>
                  ₹{service.price}
                </AccessibleText>
                {service.originalPrice && service.originalPrice > service.price ? (
                  <AccessibleText variant="caption" color={colors.textSecondary} style={styles.originalPrice}>
                    ₹{service.originalPrice}
                  </AccessibleText>
                ) : null}
              </View>

              <Button
                title={t.services.bookTest}
                size="sm"
                onPress={() => onSelectService?.(service)}
                variant="outline"
                style={{ marginTop: spacing.sm, borderColor: colors.primary }}
              />
            </View>
          </AccessibleTouchable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  trustStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  trustBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    overflow: 'hidden',
    borderWidth: 1,
  },
  imageContainer: {
    width: '100%',
    height: 108,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgePosition: {
    position: 'absolute',
  },
  cardBody: {},
  durationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  originalPrice: {
    textDecorationLine: 'line-through',
    marginLeft: 8,
  },
});
