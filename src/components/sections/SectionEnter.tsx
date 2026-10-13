import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';

export interface SectionEnterProps {
  id: string;
  sectionIndex?: number;
  children: React.ReactNode;
}

export const SectionEnter: React.FC<SectionEnterProps> = ({ id, sectionIndex = 0, children }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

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

  return (
    <Animated.View
      style={[
        styles.wrap,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
  },
});
