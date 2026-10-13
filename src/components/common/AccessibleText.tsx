import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { useAppTheme } from '../../theme/ThemeContext';

export interface AccessibleTextProps extends TextProps {
  variant?: 'caption' | 'bodySm' | 'body' | 'bodyLg' | 'h3' | 'h2' | 'h1' | 'hero';
  color?: string;
  weight?: '400' | '500' | '600' | '700' | '800';
  align?: 'left' | 'center' | 'right';
}

export const AccessibleText: React.FC<AccessibleTextProps> = ({
  variant = 'body',
  color,
  weight,
  align = 'left',
  style,
  children,
  ...props
}) => {
  const { colors, typography } = useAppTheme();
  const typoStyle = typography[variant] || typography.body;

  const resolvedStyle: TextStyle = {
    fontSize: typoStyle.fontSize,
    lineHeight: typoStyle.lineHeight,
    fontWeight: weight || typoStyle.fontWeight,
    color: color || colors.textPrimary,
    textAlign: align,
  };

  return (
    <Text
      allowFontScaling={true}
      maxFontSizeMultiplier={1.8}
      style={[resolvedStyle, style]}
      {...props}
    >
      {children}
    </Text>
  );
};
