import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Dimensions, ViewStyle } from 'react-native';
import { useAppTheme } from '../../theme/ThemeContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const SkeletonPulse: React.FC<{ style: ViewStyle }> = ({ style }) => {
  const { colors, radii } = useAppTheme();
  const opacityAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacityAnim, {
          toValue: 0.75,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.3,
          duration: 750,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [opacityAnim]);

  return (
    <Animated.View
      style={[
        {
          backgroundColor: colors.border,
          borderRadius: radii.sm,
          opacity: opacityAnim,
        },
        style,
      ]}
    />
  );
};

export const HeroSkeleton: React.FC = () => {
  const { spacing, radii } = useAppTheme();
  return (
    <View style={[styles.sectionContainer, { padding: spacing.md }]}>
      <SkeletonPulse
        style={{
          width: '100%',
          height: 175,
          borderRadius: radii.lg,
        }}
      />
    </View>
  );
};

export const CategoryChipsSkeleton: React.FC = () => {
  const { spacing, radii } = useAppTheme();
  return (
    <View style={{ flexDirection: 'row', paddingHorizontal: spacing.md, marginVertical: spacing.sm }}>
      {[90, 110, 85, 100].map((w, idx) => (
        <SkeletonPulse
          key={idx}
          style={{
            width: w,
            height: 38,
            borderRadius: radii.full,
            marginRight: spacing.sm,
          }}
        />
      ))}
    </View>
  );
};

export const QuickActionsSkeleton: React.FC = () => {
  const { spacing, radii } = useAppTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.md,
        marginVertical: spacing.sm,
      }}
    >
      {[1, 2, 3, 4].map((i) => (
        <SkeletonPulse
          key={i}
          style={{
            width: (SCREEN_WIDTH - spacing.md * 2 - spacing.sm) / 2,
            height: 72,
            borderRadius: radii.md,
            marginBottom: spacing.sm,
          }}
        />
      ))}
    </View>
  );
};

export const DoctorCarouselSkeleton: React.FC = () => {
  const { spacing, radii } = useAppTheme();
  return (
    <View style={{ paddingHorizontal: spacing.md, marginVertical: spacing.md }}>
      <SkeletonPulse style={{ width: 180, height: 22, marginBottom: spacing.md }} />
      <View style={{ flexDirection: 'row' }}>
        {[1, 2].map((i) => (
          <SkeletonPulse
            key={i}
            style={{
              width: SCREEN_WIDTH * 0.72,
              height: 180,
              borderRadius: radii.lg,
              marginRight: spacing.md,
            }}
          />
        ))}
      </View>
    </View>
  );
};

export const ServiceGridSkeleton: React.FC = () => {
  const { spacing, radii } = useAppTheme();
  const cardWidth = (SCREEN_WIDTH - spacing.md * 2 - spacing.sm) / 2;
  return (
    <View style={{ paddingHorizontal: spacing.md, marginVertical: spacing.md }}>
      <SkeletonPulse style={{ width: 190, height: 22, marginBottom: spacing.md }} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {[1, 2, 3, 4].map((i) => (
          <SkeletonPulse
            key={i}
            style={{
              width: cardWidth,
              height: 210,
              borderRadius: radii.md,
              marginBottom: spacing.md,
            }}
          />
        ))}
      </View>
    </View>
  );
};

export const PrescriptionSkeleton: React.FC = () => {
  const { spacing, radii } = useAppTheme();
  return (
    <View style={{ padding: spacing.md }}>
      {[1, 2].map((i) => (
        <SkeletonPulse
          key={i}
          style={{
            width: '100%',
            height: 140,
            borderRadius: radii.md,
            marginBottom: spacing.md,
          }}
        />
      ))}
    </View>
  );
};

export const FullHomeSkeleton: React.FC = () => {
  return (
    <View style={styles.fullContainer}>
      <HeroSkeleton />
      <CategoryChipsSkeleton />
      <QuickActionsSkeleton />
      <DoctorCarouselSkeleton />
      <ServiceGridSkeleton />
    </View>
  );
};

const styles = StyleSheet.create({
  fullContainer: {
    flex: 1,
  },
  sectionContainer: {
    width: '100%',
  },
});
