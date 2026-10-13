import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  ImageBackground,
  Animated,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SectionBackground } from '../../api/types';
import { useAppTheme } from '../../theme/ThemeContext';
import { useTranslation } from '../../localization';
import { AccessibleText } from '../common/AccessibleText';

export interface SectionWrapperProps {
  id: string;
  title?: string;
  subtitle?: string;
  seeAllLink?: boolean;
  onSeeAllPress?: () => void;
  background: SectionBackground;
  children: React.ReactNode;
  style?: ViewStyle;
  showHeader?: boolean;
  showAccentDot?: boolean;
  sectionIndex?: number;
  bandPadding?: 'none' | 'normal' | 'generous';
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  id,
  title,
  subtitle,
  seeAllLink,
  onSeeAllPress,
  background,
  children,
  style,
  showHeader = true,
  showAccentDot = false,
  sectionIndex = 0,
  bandPadding = 'normal',
}) => {
  const { colors, spacing } = useAppTheme();
  const { t } = useTranslation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    const delay = Math.min(sectionIndex * 70, 350);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 480,
        delay,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        delay,
        friction: 9,
        tension: 65,
        useNativeDriver: true,
      }),
    ]).start();
  }, [id, sectionIndex, fadeAnim, slideAnim]);

  const getLocalizedTitle = (rawTitle?: string) => {
    if (!rawTitle) return '';
    if (rawTitle.includes('Explore Care Services') || rawTitle.includes('Festival Services')) {
      return t.categories.title;
    }
    if (rawTitle.includes('Quick Actions')) {
      return t.quick.title;
    }
    if (rawTitle.includes('Diagnostics & Care') || rawTitle.includes('Fast Clinic')) {
      return t.services.title;
    }
    if (rawTitle.includes('Available Doctors') || rawTitle.includes('Consult Available')) {
      return t.doctors.title;
    }
    return rawTitle;
  };

  const getLocalizedSubtitle = (rawSubtitle?: string) => {
    if (!rawSubtitle) return undefined;
    if (rawSubtitle.includes('phlebotomist reaches you in 15-30 mins')) {
      return t.services.subtitle;
    }
    return rawSubtitle;
  };

  const verticalPad =
    bandPadding === 'none' ? 0 : bandPadding === 'generous' ? spacing.md : spacing.sm + 4;

  const displayTitle = getLocalizedTitle(title);
  const displaySubtitle = getLocalizedSubtitle(subtitle);

  const renderContent = () => (
    <View style={[styles.innerContent, { paddingVertical: verticalPad }]}>
      {showHeader && displayTitle && displayTitle.trim().length > 0 && (
        <View
          style={[
            styles.headerContainer,
            { paddingHorizontal: spacing.md, marginBottom: spacing.sm },
          ]}
        >
          <View style={styles.titleRow}>
            <View style={styles.titleWithDot}>
              {showAccentDot && (
                <View style={[styles.accentDot, { backgroundColor: colors.accent }]} />
              )}
              <AccessibleText variant="h3" weight="700" color={colors.textPrimary}>
                {displayTitle}
              </AccessibleText>
            </View>

            {seeAllLink && (
              <TouchableOpacity onPress={onSeeAllPress} activeOpacity={0.7} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <AccessibleText variant="bodySm" weight="700" color={colors.primary}>
                  {t.services.viewAll}
                </AccessibleText>
              </TouchableOpacity>
            )}
          </View>

          {displaySubtitle ? (
            <AccessibleText
              variant="bodySm"
              color={colors.textSecondary}
              style={{ marginTop: spacing.xxs }}
            >
              {displaySubtitle}
            </AccessibleText>
          ) : null}
        </View>
      )}
      {children}
    </View>
  );

  const renderWithBackground = () => {
    if (background.kind === 'gradient') {
      const gradientColors = background.value.split(',').map((c) => c.trim());
      const safeColors: [string, string, ...string[]] =
        gradientColors.length >= 2
          ? [gradientColors[0], gradientColors[1], ...gradientColors.slice(2)]
          : [colors.primary, colors.secondary];

      return (
        <LinearGradient
          colors={safeColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.backgroundContainer}
        >
          {renderContent()}
        </LinearGradient>
      );
    }

    if (background.kind === 'image') {
      return (
        <ImageBackground
          source={{ uri: background.value }}
          style={styles.backgroundContainer}
          resizeMode="cover"
        >
          <View style={{ backgroundColor: colors.overlay }}>{renderContent()}</View>
        </ImageBackground>
      );
    }

    return (
      <View
        style={[
          styles.backgroundContainer,
          { backgroundColor: background.value || colors.background },
        ]}
      >
        {renderContent()}
      </View>
    );
  };

  return (
    <Animated.View
      style={[
        styles.sectionContainer,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
        style,
      ]}
    >
      {renderWithBackground()}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    width: '100%',
  },
  backgroundContainer: {
    width: '100%',
  },
  innerContent: {
    width: '100%',
  },
  headerContainer: {
    width: '100%',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleWithDot: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 8,
  },
  accentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
});
