import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  Animated,
  ImageBackground,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { HeroBannerItem, SectionBackground } from '../../api/types';
import { useAppTheme } from '../../theme/ThemeContext';
import { useTranslation } from '../../localization';
import { AccessibleText } from '../common/AccessibleText';

export interface HeroBannerSectionProps {
  items: HeroBannerItem[];
  background?: SectionBackground;
  scrollY?: Animated.Value;
  onBookPress?: () => void;
  onSearchPress?: () => void;
  onVoiceSearchPress?: () => void;
  onSosPress?: () => void;
}

export const HeroBannerSection: React.FC<HeroBannerSectionProps> = ({
  items,
  background,
  scrollY,
  onBookPress,
  onSearchPress,
  onVoiceSearchPress,
  onSosPress,
}) => {
  const { colors, spacing, radii, isFestival, festival, typography } = useAppTheme();
  const { t, language } = useTranslation();
  const [doseTaken, setDoseTaken] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const heroItem = items[0];

  const parallaxY =
    scrollY?.interpolate({
      inputRange: [0, 220],
      outputRange: [0, -36],
      extrapolate: 'clamp',
    }) ?? 0;

  const scale =
    scrollY?.interpolate({
      inputRange: [-40, 0],
      outputRange: [1.04, 1],
      extrapolate: 'clamp',
    }) ?? 1;

  const getLocalizedGreeting = () => {
    if (language === 'te') return heroItem?.greetingTelugu ?? t.hero.greetingWithPatient;
    if (language === 'hi') return heroItem?.greetingHindi ?? t.hero.greetingWithPatient;
    return heroItem?.title ?? t.hero.greetingWithPatient;
  };

  const handleTakeDose = () => {
    setDoseTaken(true);
    Alert.alert(
      t.hero.doseLogged,
      t.hero.doseSynced,
      [{ text: t.common.ok }]
    );
  };

  const handleSos = () => {
    if (onSosPress) {
      onSosPress();
      return;
    }
    Alert.alert(
      t.hero.sosAlertTitle,
      t.hero.sosAlertMsg,
      [
        { text: t.common.cancel, style: 'cancel' },
        { text: t.common.ok, style: 'destructive' },
      ]
    );
  };

  const gradientStops = (): [string, string, ...string[]] => {
    if (background?.kind === 'gradient') {
      const parts = background.value.split(',').map((c) => c.trim());
      if (parts.length >= 2) return [parts[0], parts[1], ...parts.slice(2)];
    }
    if (background?.kind === 'color' && background.value) {
      return [background.value, colors.secondary];
    }
    return [colors.primary, colors.secondary];
  };

  const heroImage =
    heroItem?.imageUri ?? (isFestival ? festival?.bannerImageUrl : undefined);

  const inner = (
    <Animated.View
      style={[
        styles.heroInner,
        {
          paddingHorizontal: spacing.md,
          paddingBottom: spacing.lg,
          paddingTop: spacing.sm,
          transform: [{ translateY: parallaxY }, { scale }],
        },
      ]}
    >
      <View style={styles.topRow}>
        <View style={styles.hubDeliveryRow}>
          <View style={[styles.translucentPill, { backgroundColor: colors.heroPill }]}>
            <AccessibleText variant="caption" weight="700" color={colors.onPrimary}>
              {language !== 'en' ? t.hero.hub : (heroItem?.hubName ?? t.hero.hub)}
            </AccessibleText>
          </View>
          <View style={[styles.translucentPill, { backgroundColor: colors.heroPill, marginLeft: spacing.xs }]}>
            <Ionicons name="flash" size={12} color={colors.accent} style={{ marginRight: 4 }} />
            <AccessibleText variant="caption" weight="600" color={colors.onPrimary}>
              {language !== 'en' ? t.hero.delivery : (heroItem?.deliveryTime ?? t.hero.delivery)}
            </AccessibleText>
          </View>
        </View>
        <TouchableOpacity
          onPress={handleSos}
          accessibilityLabel="Emergency SOS"
          style={[styles.sosButton, { backgroundColor: colors.red }]}
        >
          <AccessibleText variant="caption" weight="800" color={colors.onPrimary}>
            {t.hero.sos}
          </AccessibleText>
        </TouchableOpacity>
      </View>

      {isFestival && festival?.greeting ? (
        <AccessibleText variant="bodySm" weight="600" color={colors.heroSubtext} style={{ marginBottom: spacing.xs }}>
          {festival.greeting}
        </AccessibleText>
      ) : null}

      <AccessibleText
        variant="hero"
        weight="800"
        color={colors.onPrimary}
        style={{ ...typography.hero, marginBottom: spacing.xxs }}
      >
        {getLocalizedGreeting()}
      </AccessibleText>

      <AccessibleText variant="body" color={colors.heroSubtext} style={{ marginBottom: spacing.md }}>
        {language !== 'en' ? t.hero.subtitle : (heroItem?.subtitle ?? t.hero.subtitle)}
      </AccessibleText>

      <View style={[styles.verifyPill, { backgroundColor: colors.heroPill, marginBottom: spacing.sm }]}>
        <Ionicons name="shield-checkmark" size={14} color={colors.onPrimary} style={{ marginRight: 6 }} />
        <AccessibleText variant="caption" weight="600" color={colors.onPrimary}>
          {language !== 'en' ? t.hero.verifiedClinic : (heroItem?.badgeText ?? t.hero.verifiedClinic)}
        </AccessibleText>
      </View>

      <View
        style={[
          styles.searchBar,
          { backgroundColor: colors.surface, borderRadius: radii.lg, marginBottom: spacing.md },
        ]}
      >
        <Ionicons name="search" size={20} color={colors.textSecondary} style={{ marginRight: spacing.sm }} />
        <TextInput
          placeholder={t.hero.searchPlaceholder}
          placeholderTextColor={colors.searchPlaceholder}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onFocus={onSearchPress}
          style={[styles.searchInput, { color: colors.textPrimary }]}
        />
        <TouchableOpacity onPress={onVoiceSearchPress} accessibilityLabel="Voice search" hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="mic-outline" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={[styles.doseCard, { backgroundColor: colors.surface, borderRadius: radii.lg }]}>
        <View style={[styles.doseIconContainer, { backgroundColor: colors.primaryLight, borderRadius: radii.md }]}>
          <Ionicons name="medical" size={20} color={colors.primary} />
        </View>
        <View style={styles.doseDetailsColumn}>
          <View style={styles.doseTitleRow}>
            <AccessibleText variant="bodySm" weight="700" color={colors.textPrimary} numberOfLines={1} style={{ flex: 1 }}>
              {heroItem?.doseInfo?.medicineName ?? t.hero.nextDose}
            </AccessibleText>
            <View style={[styles.timeBadge, { backgroundColor: colors.doseTimeBadge }]}>
              <AccessibleText variant="caption" weight="700" color={colors.warning}>
                {heroItem?.doseInfo?.time ?? '—'}
              </AccessibleText>
            </View>
          </View>
          <AccessibleText variant="caption" color={colors.textSecondary} numberOfLines={2}>
            {language === 'te'
              ? 'మీరు మందులు తీసుకున్నప్పుడు నొక్కండి'
              : language === 'hi'
                ? 'दवा लेने के बाद यहां टैप करें'
                : (heroItem?.doseInfo?.subtext ?? 'Tap when you have taken your medicine')}
          </AccessibleText>
        </View>
        <TouchableOpacity
          onPress={handleTakeDose}
          disabled={doseTaken}
          style={[
            styles.takeButton,
            {
              backgroundColor: doseTaken ? colors.success : colors.primary,
              borderRadius: radii.md,
            },
          ]}
          accessibilityLabel="Mark dose taken"
        >
          <AccessibleText variant="bodySm" weight="700" color={colors.onPrimary}>
            {doseTaken ? t.hero.taken : t.hero.take}
          </AccessibleText>
        </TouchableOpacity>
      </View>

      {onBookPress ? (
        <TouchableOpacity
          onPress={onBookPress}
          style={[styles.bookRow, { marginTop: spacing.sm }]}
          accessibilityRole="button"
          accessibilityLabel="Book doctor visit"
        >
          <AccessibleText variant="bodySm" weight="700" color={colors.onPrimary}>
            {t.hero.bookAppointment} →
          </AccessibleText>
        </TouchableOpacity>
      ) : null}

      <AccessibleText variant="caption" color={colors.heroSubtext} style={{ marginTop: spacing.sm }}>
        {language !== 'en' ? t.hero.statsText : (heroItem?.statsText ?? t.hero.statsText)}
      </AccessibleText>
    </Animated.View>
  );

  if (heroImage) {
    return (
      <ImageBackground source={{ uri: heroImage }} style={styles.fullBleed} resizeMode="cover">
        <LinearGradient colors={[...gradientStops(), 'transparent']} style={styles.fullBleed}>
          {inner}
        </LinearGradient>
      </ImageBackground>
    );
  }

  return (
    <LinearGradient colors={gradientStops()} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.fullBleed}>
      {inner}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  fullBleed: {
    width: '100%',
  },
  heroInner: {
    width: '100%',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  hubDeliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    flexWrap: 'wrap',
  },
  translucentPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sosButton: {
    minWidth: 44,
    minHeight: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  verifyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    paddingHorizontal: 14,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 8,
  },
  doseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  doseIconContainer: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  doseDetailsColumn: {
    flex: 1,
    marginRight: 8,
  },
  doseTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 6,
  },
  timeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  takeButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    minHeight: 44,
    justifyContent: 'center',
  },
  bookRow: {
    alignSelf: 'flex-start',
  },
});
