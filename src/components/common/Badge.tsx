import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useAppTheme } from '../../theme/ThemeContext';
import { AccessibleText } from './AccessibleText';

export interface BadgeProps {
  label: string;
  variant?: 'primary' | 'accent' | 'success' | 'warning';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'primary', style }) => {
  const { colors, radii, spacing } = useAppTheme();

  const getBg = () => {
    switch (variant) {
      case 'accent':
        return colors.accentLight;
      case 'success':
        return '#DCFCE7';
      case 'warning':
        return '#FEF3C7';
      default:
        return colors.badgeBackground;
    }
  };

  const getColor = () => {
    switch (variant) {
      case 'accent':
        return colors.secondary;
      case 'success':
        return colors.success;
      case 'warning':
        return colors.warning;
      default:
        return colors.primary;
    }
  };

  return (
    <View
      style={[
        {
          backgroundColor: getBg(),
          paddingHorizontal: spacing.sm,
          paddingVertical: spacing.xxs + 1,
          borderRadius: radii.full,
          alignSelf: 'flex-start',
        },
        style,
      ]}
    >
      <AccessibleText variant="caption" weight="600" color={getColor()}>
        {label}
      </AccessibleText>
    </View>
  );
};
