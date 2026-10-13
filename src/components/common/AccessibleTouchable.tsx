import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useAppTheme } from '../../theme/ThemeContext';

export interface AccessibleTouchableProps extends TouchableOpacityProps {
  ensureMinTouchTarget?: boolean;
}

export const AccessibleTouchable: React.FC<AccessibleTouchableProps> = ({
  ensureMinTouchTarget = true,
  style,
  hitSlop = { top: 8, bottom: 8, left: 8, right: 8 },
  activeOpacity = 0.7,
  children,
  ...props
}) => {
  const { minTouchTarget } = useAppTheme();

  const minTargetStyle: ViewStyle = ensureMinTouchTarget
    ? {
      minHeight: minTouchTarget,
      minWidth: minTouchTarget,
      justifyContent: 'center',
      alignItems: 'center',
    }
    : {};

  return (
    <TouchableOpacity
      activeOpacity={activeOpacity}
      hitSlop={hitSlop}
      accessibilityRole="button"
      style={[minTargetStyle, style]}
      {...props}
    >
      {children}
    </TouchableOpacity>
  );
};
