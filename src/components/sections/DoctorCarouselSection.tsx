import React from 'react';
import { ScrollView, View, StyleSheet, Image, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Doctor } from '../../api/types';
import { useAppTheme } from '../../theme/ThemeContext';
import { useTranslation } from '../../localization';
import { AccessibleTouchable } from '../common/AccessibleTouchable';
import { AccessibleText } from '../common/AccessibleText';
import { Button } from '../common/Button';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface DoctorCarouselSectionProps {
  items: Doctor[];
  onSelectDoctor?: (doctor: Doctor) => void;
}

export const DoctorCarouselSection: React.FC<DoctorCarouselSectionProps> = ({
  items,
  onSelectDoctor,
}) => {
  const { colors, spacing, radii } = useAppTheme();
  const { t } = useTranslation();
  const cardWidth = Math.min(SCREEN_WIDTH * 0.78, 320);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.container, { paddingHorizontal: spacing.md, paddingBottom: spacing.sm }]}
      decelerationRate="fast"
      snapToInterval={cardWidth + spacing.md}
    >
      {items.map((doctor) => (
        <View
          key={doctor.id}
          style={[
            styles.card,
            {
              width: cardWidth,
              backgroundColor: colors.surface,
              borderRadius: radii.xl,
              padding: spacing.md,
              borderColor: colors.border,
              marginRight: spacing.md,
            },
          ]}
        >
          <View style={styles.topRow}>
            <Image
              source={{ uri: doctor.photoUrl }}
              style={[styles.photo, { borderRadius: radii.full, backgroundColor: colors.divider }]}
              resizeMode="cover"
            />
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <AccessibleText variant="bodyLg" weight="700" numberOfLines={1}>
                {doctor.name}
              </AccessibleText>
              <AccessibleText variant="caption" color={colors.primary} weight="600" numberOfLines={2} style={{ marginTop: 4 }}>
                {doctor.specialty}
              </AccessibleText>

              {doctor.rating ? (
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color={colors.star} />
                  <AccessibleText variant="caption" weight="700" color={colors.textPrimary} style={{ marginLeft: 4 }}>
                    {doctor.rating.toFixed(1)}
                  </AccessibleText>
                  {doctor.experienceYears ? (
                    <AccessibleText variant="caption" color={colors.textSecondary} style={{ marginLeft: 6 }}>
                      · {doctor.experienceYears} {t.doctors.experience}
                    </AccessibleText>
                  ) : null}
                </View>
              ) : null}
            </View>
          </View>

          {doctor.languages && doctor.languages.length > 0 ? (
            <View style={[styles.langRow, { marginTop: spacing.sm }]}>
              <Ionicons name="chatbubbles-outline" size={14} color={colors.textSecondary} style={{ marginRight: 6 }} />
              <AccessibleText variant="caption" color={colors.textSecondary}>
                {doctor.languages.join(' · ')}
              </AccessibleText>
            </View>
          ) : null}

          <View
            style={[
              styles.slotBadge,
              {
                backgroundColor: colors.primaryLight,
                borderRadius: radii.md,
                padding: spacing.sm,
                marginVertical: spacing.sm,
              },
            ]}
          >
            <Ionicons name="time-outline" size={15} color={colors.primary} style={{ marginRight: 8 }} />
            <AccessibleText variant="caption" weight="600" color={colors.primary} style={{ flex: 1 }}>
              {t.header.care15m} · Next slot today · 4:30 PM
            </AccessibleText>
          </View>

          <View style={styles.bottomRow}>
            <View>
              <AccessibleText variant="caption" color={colors.textSecondary}>
                {t.doctors.fee}
              </AccessibleText>
              <AccessibleText variant="h3" weight="800" color={colors.textPrimary}>
                ₹{doctor.feeInr}
              </AccessibleText>
            </View>
            <Button title={t.doctors.consult} size="sm" onPress={() => onSelectDoctor?.(doctor)} variant="primary" />
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  card: {
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  photo: {
    width: 64,
    height: 64,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  slotBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
