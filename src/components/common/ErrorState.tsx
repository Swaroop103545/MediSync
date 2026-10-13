import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/ThemeContext';
import { AccessibleText } from './AccessibleText';
import { Button } from './Button';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  style?: ViewStyle;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Unable to Load Data',
  message = 'A simulated connection or server issue occurred. Tap below to retry.',
  onRetry,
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
            backgroundColor: '#FEE2E2',
            marginBottom: spacing.md,
            borderRadius: radii.full,
          },
        ]}
      >
        <Ionicons name="cloud-offline-outline" size={36} color={colors.error} />
      </View>
      <AccessibleText
        variant="h3"
        align="center"
        weight="700"
        color={colors.error}
        style={{ marginBottom: spacing.xs }}
      >
        {title}
      </AccessibleText>
      <AccessibleText
        variant="body"
        align="center"
        color={colors.textSecondary}
        style={{ marginBottom: onRetry ? spacing.lg : 0 }}
      >
        {message}
      </AccessibleText>
      {onRetry && (
        <Button
          title="Try Again"
          onPress={onRetry}
          variant="primary"
          icon={<Ionicons name="refresh" size={18} color="#FFFFFF" />}
        />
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
    width: 68,
    height: 68,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
