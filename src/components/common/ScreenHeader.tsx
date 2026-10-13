import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '../../theme/ThemeContext';
import { AccessibleText } from './AccessibleText';

export interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  rightAccessory?: React.ReactNode;
  style?: ViewStyle;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  rightAccessory,
  style,
}) => {
  const { colors, spacing } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrap,
        {
          paddingTop: insets.top > 0 ? spacing.xs : spacing.sm,
          paddingHorizontal: spacing.md,
          paddingBottom: spacing.md,
          backgroundColor: colors.surface,
          borderBottomColor: colors.border,
        },
        style,
      ]}
    >
      <View style={styles.row}>
        <View style={styles.textCol}>
          <AccessibleText variant="h2" weight="800" color={colors.textPrimary}>
            {title}
          </AccessibleText>
          {subtitle ? (
            <AccessibleText
              variant="bodySm"
              color={colors.textSecondary}
              style={{ marginTop: spacing.xxs }}
            >
              {subtitle}
            </AccessibleText>
          ) : null}
        </View>
        {rightAccessory}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    borderBottomWidth: StyleSheet.hairlineWidth * 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  textCol: {
    flex: 1,
    paddingRight: 8,
  },
});
