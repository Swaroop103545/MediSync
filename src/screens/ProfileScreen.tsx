import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '../store';
import { setDevModalVisible, AppLanguage } from '../store/devSlice';
import { useAppTheme } from '../theme/ThemeContext';
import { AccessibleText } from '../components/common/AccessibleText';
import { Button } from '../components/common/Button';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { useTranslation } from '../localization';

export const ProfileScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { colors, spacing, radii } = useAppTheme();
  const { language, activeConfigType } = useAppSelector((state) => state.dev);
  const config = useAppSelector((state) => state.config.data);
  const { t, changeLanguage } = useTranslation();

  const languages: { code: AppLanguage; label: string; sub: string }[] = [
    { code: 'en', label: 'English', sub: 'Default' },
    { code: 'te', label: 'తెలుగు (Telugu)', sub: 'ఆంధ్ర & తెలంగాణ' },
    { code: 'hi', label: 'हिन्दी (Hindi)', sub: 'भारत' },
  ];

  const festivalLabel =
    language === 'te'
      ? 'దీపావళి పండుగ 🪔'
      : language === 'hi'
      ? 'दिवाली पर्व 🪔'
      : 'Diwali Festival 🪔';

  const normalLabel =
    language === 'te'
      ? 'సాధారణ రోజు'
      : language === 'hi'
      ? 'सामान्य दिन'
      : 'Standard Normal Day';

  const sectionsLabel =
    language === 'te'
      ? `${config.sections.length} విభాగాలు`
      : language === 'hi'
      ? `${config.sections.length} अनुभाग`
      : `${config.sections.length} sections defined`;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title={t.profile.title}
        subtitle={t.profile.subtitle}
      />

      <ScrollView contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xxl }}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: radii.xl,
              borderColor: colors.border,
              borderWidth: 1,
              padding: spacing.lg,
              marginBottom: spacing.md,
            },
          ]}
        >
          <View style={styles.profileHeader}>
            <View
              style={[
                styles.avatarCircle,
                { backgroundColor: colors.primaryLight, borderRadius: radii.full },
              ]}
            >
              <Ionicons name="person" size={32} color={colors.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <AccessibleText variant="h3" weight="800">
                {t.profile.patientName}
              </AccessibleText>
              <AccessibleText variant="bodySm" color={colors.textSecondary}>
                {t.profile.patientDetails}
              </AccessibleText>
              <AccessibleText variant="caption" color={colors.primary} weight="600" style={{ marginTop: 2 }}>
                {t.profile.patientLocation}
              </AccessibleText>
            </View>
          </View>
        </View>

        {/* Patient Language Preference */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: radii.xl,
              borderColor: colors.border,
              borderWidth: 1,
              padding: spacing.lg,
              marginBottom: spacing.md,
            },
          ]}
        >
          <AccessibleText variant="bodyLg" weight="800" style={{ marginBottom: spacing.xs }}>
            {t.profile.preferredLanguage}
          </AccessibleText>
          <AccessibleText variant="caption" color={colors.textSecondary} style={{ marginBottom: spacing.md }}>
            {t.profile.languageSub}
          </AccessibleText>

          <View style={styles.langRow}>
            {languages.map((item) => {
              const isSelected = language === item.code;
              return (
                <TouchableOpacity
                  key={item.code}
                  onPress={() => changeLanguage(item.code)}
                  style={[
                    styles.langButton,
                    {
                      backgroundColor: isSelected ? colors.primaryLight : 'transparent',
                      borderColor: isSelected ? colors.primary : colors.border,
                      borderRadius: radii.md,
                      padding: spacing.sm,
                    },
                  ]}
                  activeOpacity={0.7}
                >
                  <AccessibleText
                    variant="bodySm"
                    weight={isSelected ? '700' : '500'}
                    color={isSelected ? colors.primary : colors.textPrimary}
                  >
                    {item.label}
                  </AccessibleText>
                  <AccessibleText variant="caption" color={colors.textSecondary}>
                    {item.sub}
                  </AccessibleText>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: radii.xl,
              borderColor: colors.border,
              borderWidth: 1,
              padding: spacing.lg,
              marginBottom: spacing.md,
            },
          ]}
        >
          <AccessibleText variant="bodyLg" weight="800" style={{ marginBottom: spacing.xs }}>
            {t.profile.liveConfig}
          </AccessibleText>
          <AccessibleText variant="caption" color={colors.textSecondary} style={{ marginBottom: spacing.md }}>
            {t.profile.liveConfigSub}
          </AccessibleText>

          <View style={styles.metaRow}>
            <AccessibleText variant="caption" color={colors.textSecondary}>
              {t.profile.activeTheme}
            </AccessibleText>
            <AccessibleText variant="caption" weight="700">
              {activeConfigType === 'festival' ? festivalLabel : normalLabel}
            </AccessibleText>
          </View>
          <View style={styles.metaRow}>
            <AccessibleText variant="caption" color={colors.textSecondary}>
              {t.profile.configVersion}
            </AccessibleText>
            <AccessibleText variant="caption" weight="700">
              v{config.version}
            </AccessibleText>
          </View>
          <View style={styles.metaRow}>
            <AccessibleText variant="caption" color={colors.textSecondary}>
              {t.profile.activeSections}
            </AccessibleText>
            <AccessibleText variant="caption" weight="700">
              {sectionsLabel}
            </AccessibleText>
          </View>

          <Button
            title={t.profile.openDevControls}
            variant="outline"
            onPress={() => dispatch(setDevModalVisible(true))}
            style={{ marginTop: spacing.md }}
          />
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: radii.xl,
              borderColor: colors.border,
              borderWidth: 1,
              padding: spacing.lg,
            },
          ]}
        >
          <AccessibleText variant="bodyLg" weight="800" style={{ marginBottom: spacing.xs }}>
            {t.profile.helpdeskTitle}
          </AccessibleText>
          <AccessibleText variant="caption" color={colors.textSecondary} style={{ marginBottom: spacing.md }}>
            {language === 'te'
              ? 'ప్రత్యక్ష వాట్సాప్ మరియు ఫోన్ ద్వారా సహాయం'
              : language === 'hi'
              ? 'सीधी व्हाट्सएप एवं फोन सहायता'
              : 'Direct WhatsApp and voice assistance'}
          </AccessibleText>

          <TouchableOpacity
            style={{ marginBottom: spacing.sm }}
            onPress={() => Linking.openURL('tel:+914023558900').catch(() => {})}
          >
            <AccessibleText variant="caption" weight="700" color={colors.primary}>
              {language === 'te' ? 'హైదరాబాద్ క్లినిక్:' : language === 'hi' ? 'हैदराबाद क्लिनिक:' : 'Hyderabad Clinic:'}
            </AccessibleText>
            <AccessibleText variant="caption" color={colors.textSecondary}>
              Road No. 36, Jubilee Hills • +91 40 2355 8900
            </AccessibleText>
          </TouchableOpacity>

          <TouchableOpacity
            style={{ marginBottom: spacing.sm }}
            onPress={() => Linking.openURL('tel:+918662481122').catch(() => {})}
          >
            <AccessibleText variant="caption" weight="700" color={colors.primary}>
              {language === 'te' ? 'విజయవాడ క్లినిక్:' : language === 'hi' ? 'विजयवाड़ा क्लिनिक:' : 'Vijayawada Clinic:'}
            </AccessibleText>
            <AccessibleText variant="caption" color={colors.textSecondary}>
              Benz Circle • +91 866 248 1122
            </AccessibleText>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#25D36615',
              borderRadius: radii.md,
              padding: spacing.sm,
              marginTop: spacing.xs,
              borderWidth: 1,
              borderColor: '#25D36640',
            }}
            onPress={() => Linking.openURL('https://wa.me/914023558900').catch(() => {})}
          >
            <Ionicons name="logo-whatsapp" size={18} color="#25D366" style={{ marginRight: spacing.xs }} />
            <AccessibleText variant="caption" weight="700" color="#128C7E">
              {t.profile.whatsappHelp}
            </AccessibleText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  langButton: {
    flex: 1,
    marginHorizontal: 3,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
});
