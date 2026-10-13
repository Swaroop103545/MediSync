import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { OfferStripItem } from '../../api/types';
import { useAppTheme } from '../../theme/ThemeContext';
import { AccessibleText } from '../common/AccessibleText';
import { AccessibleTouchable } from '../common/AccessibleTouchable';
import { useTranslation } from '../../localization';

export interface OfferStripSectionProps {
  items: OfferStripItem[];
  onOfferPress?: (offer: OfferStripItem) => void;
}

export const OfferStripSection: React.FC<OfferStripSectionProps> = ({
  items,
  onOfferPress,
}) => {
  const { colors, spacing, radii, isFestival, minTouchTarget } = useAppTheme();
  const { language } = useTranslation();
  const rawOffer = items[0] ?? {
    id: 'offer-def',
    message: 'Book online — show WhatsApp QR at the clinic desk for priority check-in.',
    code: 'TAPZA',
  };

  const localizedMessage =
    language === 'te'
      ? isFestival
        ? 'దీపావళి పండుగ ఆఫర్: ఉచిత BP & షుగర్ టెస్ట్. క్లినిక్ వద్ద QR చూపించండి.'
        : 'ఆన్‌లైన్‌లో బుక్ చేయండి — ప్రాధాన్యత చెక్-ఇన్ కోసం క్లినిక్ డెస్క్ వద్ద వాట్సాప్ QR చూపించండి.'
      : language === 'hi'
      ? isFestival
        ? 'दिवाली विशेष: मुफ्त बीपी व शुगर जांच। क्लिनिक में क्यूआर दिखाएं।'
        : 'ऑनलाइन बुक करें — प्राथमिकता चेक-इन के लिए क्लिनिक डेस्क पर व्हाट्सएप क्यूआर दिखाएं।'
      : rawOffer.message;

  const offer = {
    ...rawOffer,
    message: localizedMessage,
  };

  return (
    <View style={[styles.container, { paddingHorizontal: spacing.md }]}>
      <AccessibleTouchable
        onPress={() => onOfferPress?.(offer)}
        style={[
          styles.strip,
          {
            backgroundColor: colors.offerBackground,
            borderColor: colors.offerBorder,
            borderRadius: radii.lg,
            paddingHorizontal: spacing.md,
            minHeight: minTouchTarget,
          },
        ]}
      >
        <Ionicons
          name={isFestival ? 'sparkles' : 'flash'}
          size={20}
          color={colors.offerAccent}
          style={{ marginRight: spacing.sm }}
        />
        <View style={{ flex: 1 }}>
          <AccessibleText variant="bodySm" weight="600" color={colors.offerText}>
            {offer.message}
          </AccessibleText>
        </View>
        {offer.code ? (
          <View
            style={[
              styles.codeTag,
              {
                backgroundColor: colors.offerAccent,
                borderRadius: radii.sm,
                paddingHorizontal: spacing.sm,
                paddingVertical: 4,
                marginLeft: spacing.sm,
              },
            ]}
          >
            <AccessibleText variant="caption" weight="700" color={colors.onPrimary}>
              {offer.code}
            </AccessibleText>
          </View>
        ) : null}
      </AccessibleTouchable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  strip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingVertical: 10
  },
  codeTag: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
