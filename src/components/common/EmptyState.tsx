import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/ThemeContext';
import { AccessibleText } from './AccessibleText';
import { Button } from './Button';

export interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  actionTitle?: string;
  onAction?: () => void;
  style?: ViewStyle;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'file-tray-outline',
  title,
  description,
  actionTitle,
  onAction,
  style,
}) => {
  const { colors, spacing, radii } = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        {
          padding: spacing.xl,
          backgroundColor: colors.surface,
          borderRadius: radii.lg,
          borderColor: colors.border,
          borderWidth: 1,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          {
            backgroundColor: colors.primaryLight,
            marginBottom: spacing.md,
            borderRadius: radii.full,
          },
        ]}
      >
        <Ionicons name={icon} size={36} color={colors.primary} />
      </View>
      <AccessibleText
        variant="h3"
        align="center"
        weight="700"
        style={{ marginBottom: spacing.xs }}
      >
        {title}
      </AccessibleText>
      <AccessibleText
        variant="body"
        align="center"
        color={colors.textSecondary}
        style={{ marginBottom: actionTitle ? spacing.lg : 0 }}
      >
        {description}
      </AccessibleText>
      {actionTitle && onAction && (
        <Button title={actionTitle} onPress={onAction} variant="primary" size="md" />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 16,
  },
  iconCircle: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
