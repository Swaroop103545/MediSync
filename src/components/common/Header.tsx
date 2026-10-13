import React, { useState } from 'react';
import {
  Animated,
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/ThemeContext';
import { useAppDispatch, useAppSelector } from '../../store';
import { setDevModalVisible, setLanguage, setActiveConfigType } from '../../store/devSlice';
import { fetchLayoutConfig, setConfigType } from '../../store/configSlice';
import { fetchDoctors } from '../../store/doctorsSlice';
import { useTranslation } from '../../localization';
import { AccessibleText } from './AccessibleText';

export interface HeaderProps {
  scrollY?: Animated.Value;
  onProfilePress?: () => void;
  onNotificationPress?: () => void;
  onLocationPress?: () => void;
  onDevPress?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  scrollY,
  onProfilePress,
  onNotificationPress,
  onLocationPress,
  onDevPress,
}) => {
  const { colors, spacing, radii, isFestival, festival } = useAppTheme();
  const { t, language } = useTranslation();
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const { activeConfigType } = useAppSelector((state) => state.dev);
  const isFromCache = useAppSelector((state) => state.config.isFromCache);
  const [avatarError, setAvatarError] = useState(false);

  const scrollOffset = scrollY ?? new Animated.Value(0);

  // Elevation & shadow on scroll
  const headerElevation = scrollOffset.interpolate({
    inputRange: [0, 24],
    outputRange: [0, 5],
    extrapolate: 'clamp',
  });

  const headerShadowOpacity = scrollOffset.interpolate({
    inputRange: [0, 24],
    outputRange: [0, 0.08],
    extrapolate: 'clamp',
  });

  // Secondary sub-bar collapses seamlessly when scrolling down
  const subBarOpacity = scrollOffset.interpolate({
    inputRange: [0, 24, 48],
    outputRange: [1, 0.4, 0],
    extrapolate: 'clamp',
  });

  const subBarHeight = scrollOffset.interpolate({
    inputRange: [0, 48],
    outputRange: [38, 0],
    extrapolate: 'clamp',
  });

  const subBarMarginTop = scrollOffset.interpolate({
    inputRange: [0, 48],
    outputRange: [spacing.xs, 0],
    extrapolate: 'clamp',
  });

  const handleToggleFestival = async () => {
    const nextType = activeConfigType === 'normal' ? 'festival' : 'normal';
    dispatch(setActiveConfigType(nextType));
    dispatch(setConfigType(nextType));
    await dispatch(fetchLayoutConfig());
    dispatch(fetchDoctors());
  };

  const handleLocationPress = () => {
    if (onLocationPress) {
      onLocationPress();
      return;
    }
    Alert.alert(t.header.clinicDetailsTitle, t.header.clinicDetailsMsg, [{ text: t.common.ok }]);
  };

  const handleNotificationPress = () => {
    if (onNotificationPress) {
      onNotificationPress();
      return;
    }
    Alert.alert(t.header.notificationsTitle, t.header.notificationsMsg, [{ text: t.common.ok }]);
  };

  const handleDevPress = () => {
    if (onDevPress) {
      onDevPress();
    } else {
      dispatch(setDevModalVisible(true));
    }
  };

  const languages = [
    { key: 'en' as const, label: 'EN' },
    { key: 'hi' as const, label: 'हिन्दी' },
    { key: 'te' as const, label: 'తెలుగు' },
  ];

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderBottomColor: colors.border,
          paddingTop: Math.max(insets.top, 24),
          shadowColor: colors.shadow,
          shadowOpacity: headerShadowOpacity,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 3 },
          elevation: headerElevation as unknown as number,
        },
      ]}
    >
      {isFestival && (
        <View style={[styles.festiveAccentBar, { backgroundColor: colors.accent }]} />
      )}

      <View style={[styles.innerContainer, { paddingHorizontal: spacing.md }]}>
        <View style={styles.mainRow}>
          <TouchableOpacity
            style={styles.locationContainer}
            onPress={handleLocationPress}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Select Clinic Location"
          >
            <View
              style={[
                styles.locationIconBadge,
                {
                  backgroundColor: colors.primaryLight,
                  borderRadius: radii.md,
                },
              ]}
            >
              <Ionicons name="location-sharp" size={17} color={colors.primary} />
            </View>

            <View style={styles.locationTextColumn}>
              <View style={styles.locationTitleRow}>
                <AccessibleText
                  variant="bodySm"
                  weight="800"
                  color={colors.textPrimary}
                  numberOfLines={1}
                  style={styles.locationTitle}
                >
                  {t.header.location}
                </AccessibleText>
                <Ionicons
                  name="chevron-down"
                  size={14}
                  color={colors.textSecondary}
                  style={styles.chevronIcon}
                />
              </View>

              <View style={styles.clinicSubtitleRow}>
                <AccessibleText
                  variant="caption"
                  weight="500"
                  color={colors.textSecondary}
                  numberOfLines={1}
                >
                  {t.header.clinicName}
                </AccessibleText>
                <View style={[styles.livePulseDot, { backgroundColor: colors.success }]} />
                <AccessibleText
                  variant="caption"
                  weight="700"
                  color={colors.success}
                >
                  {t.header.open}
                </AccessibleText>
              </View>
            </View>
          </TouchableOpacity>

          <View style={styles.actionsCluster}>
            <TouchableOpacity
              onPress={handleToggleFestival}
              accessibilityLabel="Toggle festive theme"
              style={[
                styles.festivePill,
                {
                  backgroundColor: isFestival ? colors.festivePillBg : colors.surface,
                  borderColor: isFestival ? colors.festivePillBorder : colors.border,
                  borderRadius: radii.full,
                },
              ]}
              activeOpacity={0.75}
            >
              <Ionicons
                name={isFestival ? 'sparkles' : 'sparkles-outline'}
                size={13}
                color={isFestival ? colors.festivePillText : colors.textSecondary}
              />
              <AccessibleText
                variant="caption"
                weight="700"
                color={isFestival ? colors.festivePillText : colors.textSecondary}
                style={styles.festiveLabel}
                numberOfLines={1}
              >
                {isFestival ? festival?.name ?? 'Festive' : 'Festive'}
              </AccessibleText>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleNotificationPress}
              accessibilityLabel="View notifications"
              style={[
                styles.iconButton,
                {
                  backgroundColor: colors.divider,
                  borderRadius: radii.full,
                  minWidth: 36,
                  minHeight: 36,
                },
              ]}
              activeOpacity={0.7}
            >
              <Ionicons name="notifications-outline" size={18} color={colors.textPrimary} />
              <View style={[styles.notificationDot, { backgroundColor: colors.accent }]} />
            </TouchableOpacity>
          </View>
        </View>

        <Animated.View
          style={[
            styles.subBarContainer,
            {
              opacity: subBarOpacity,
              maxHeight: subBarHeight,
              marginTop: subBarMarginTop,
            },
          ]}
        >
          <View
            style={[
              styles.languageSegment,
              {
                backgroundColor: colors.divider,
                borderRadius: radii.full,
              },
            ]}
          >
            {languages.map((item) => {
              const selected = language === item.key;
              return (
                <TouchableOpacity
                  key={item.key}
                  onPress={() => dispatch(setLanguage(item.key))}
                  style={[
                    styles.langPill,
                    selected && {
                      backgroundColor: colors.primary,
                      borderRadius: radii.full,
                    },
                  ]}
                  activeOpacity={0.8}
                  accessibilityState={{ selected }}
                  accessibilityLabel={`Switch language to ${item.label}`}
                >
                  <AccessibleText
                    variant="caption"
                    weight={selected ? '700' : '600'}
                    color={selected ? colors.onPrimary : colors.textSecondary}
                  >
                    {item.label}
                  </AccessibleText>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.statusChipsRow}>
            {isFromCache ? (
              <View
                style={[
                  styles.statusChip,
                  {
                    backgroundColor: colors.warning + '20',
                    borderColor: colors.warning,
                  },
                ]}
              >
                <Ionicons name="cloud-offline-outline" size={12} color={colors.warning} />
                <AccessibleText
                  variant="caption"
                  weight="700"
                  color={colors.warning}
                  style={styles.statusChipText}
                >
                  {t.header.cached}
                </AccessibleText>
              </View>
            ) : (
              <View
                style={[
                  styles.statusChip,
                  {
                    backgroundColor: colors.primaryLight,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Ionicons name="flash" size={11} color={colors.primary} />
                <AccessibleText
                  variant="caption"
                  weight="700"
                  color={colors.primary}
                  style={styles.statusChipText}
                >
                  {t.header.care15m}
                </AccessibleText>
              </View>
            )}

            <View
              style={[
                styles.statusChip,
                {
                  backgroundColor: colors.divider,
                  borderColor: colors.border,
                },
              ]}
            >
              <Ionicons name="shield-checkmark" size={11} color={colors.success} />
              <AccessibleText
                variant="caption"
                weight="600"
                color={colors.textSecondary}
                style={styles.statusChipText}
              >
                {t.header.verified}
              </AccessibleText>
            </View>
          </View>
        </Animated.View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    zIndex: 100,
    borderBottomWidth: StyleSheet.hairlineWidth * 1.5,
  },
  festiveAccentBar: {
    height: 3,
    width: '100%',
  },
  innerContainer: {
    paddingBottom: 10,
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 16,
    paddingTop: 2
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 6,
  },
  locationIconBadge: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  locationTextColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  locationTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationTitle: {
    flexShrink: 1,
  },
  chevronIcon: {
    marginLeft: 3,
  },
  clinicSubtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 1,
  },
  livePulseDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginHorizontal: 5,
  },
  actionsCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  festivePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderWidth: 1,
    maxWidth: 95,
  },
  festiveLabel: {
    marginLeft: 3,
    fontSize: 11,
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    position: 'absolute',
    top: 7,
    right: 7,
  },
  avatarButton: {
    borderWidth: 1.5,
    padding: 1,
  },
  avatarImage: {
    width: 32,
    height: 32,
  },
  avatarFallback: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  languageSegment: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 2,
  },
  langPill: {
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusChipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    paddingVertical: 3.5,
    borderRadius: 999,
    borderWidth: 0.5,
  },
  statusChipText: {
    marginLeft: 3,
    fontSize: 11,
  },
});
