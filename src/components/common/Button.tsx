import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  View,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useAppTheme } from '../../theme/ThemeContext';
import { AccessibleTouchable } from './AccessibleTouchable';
import { AccessibleText } from './AccessibleText';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  style,
  textStyle,
}) => {
  const { colors, spacing, radii, minTouchTarget } = useAppTheme();

  const getBackgroundColor = () => {
    if (disabled) return colors.border;
    switch (variant) {
      case 'primary':
        return colors.primary;
      case 'secondary':
        return colors.secondary;
      case 'outline':
      case 'ghost':
        return 'transparent';
    }
  };

  const getBorderColor = () => {
    if (disabled) return colors.border;
    if (variant === 'outline') return colors.primary;
    return 'transparent';
  };

  const getTextColor = () => {
    if (disabled) return colors.textSecondary;
    switch (variant) {
      case 'primary':
        return colors.onPrimary;
      case 'secondary':
        return colors.onAccent;
      case 'outline':
      case 'ghost':
        return colors.primary;
    }
  };

  const getPadding = () => {
    switch (size) {
      case 'sm':
        return { paddingHorizontal: spacing.md, paddingVertical: spacing.xs + 2 };
      case 'lg':
        return { paddingHorizontal: spacing.xl, paddingVertical: spacing.md };
      default:
        return { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm + 4 };
    }
  };

  return (
    <AccessibleTouchable
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: getBackgroundColor(),
          borderColor: getBorderColor(),
          borderWidth: variant === 'outline' ? 1.5 : 0,
          borderRadius: radii.md,
          minHeight: minTouchTarget,
          ...getPadding(),
        },
        style,
      ]}
    >
      <View style={styles.contentRow}>
        {loading ? (
          <ActivityIndicator
            size="small"
            color={getTextColor()}
            style={{ marginRight: spacing.sm }}
          />
        ) : (
          icon && <View style={{ marginRight: spacing.sm }}>{icon}</View>
        )}
        <AccessibleText
          variant={size === 'lg' ? 'bodyLg' : 'body'}
          weight="600"
          color={getTextColor()}
          style={textStyle}
        >
          {title}
        </AccessibleText>
      </View>
    </AccessibleTouchable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
