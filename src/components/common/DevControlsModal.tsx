import React, { useState } from 'react';
import {
  Modal,
  View,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  setLatency,
  toggleFailure,
  toggleEmpty,
  setActiveConfigType,
  setLanguage,
  setDevModalVisible,
  resetDevState,
  AppLanguage,
} from '../../store/devSlice';
import { fetchLayoutConfig, setConfigType } from '../../store/configSlice';
import { fetchDoctors } from '../../store/doctorsSlice';
import { fetchPrescriptions } from '../../store/prescriptionsSlice';
import { fetchBookings } from '../../store/bookingsSlice';
import { mockBackend } from '../../api/mockBackend';
import { useAppTheme } from '../../theme/ThemeContext';
import { AccessibleText } from './AccessibleText';
import { Button } from './Button';
import { AccessibleTouchable } from './AccessibleTouchable';
import { useTranslation } from '../../localization';

export const DevControlsModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const { colors, spacing, radii } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { height: screenHeight } = useWindowDimensions();
  const { t } = useTranslation();

  const {
    devModalVisible,
    simulatedLatencyMs,
    simulateFailure,
    simulateEmpty,
    activeConfigType,
    language,
  } = useAppSelector((state) => state.dev);

  const isCached = useAppSelector((state) => state.config.isFromCache);
  const config = useAppSelector((state) => state.config.data);

  // Loading & status states
  const [switchingConfig, setSwitchingConfig] = useState<string | null>(null);
  const [refreshingAll, setRefreshingAll] = useState(false);
  const [resettingSlots, setResettingSlots] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    text: string;
    type: 'success' | 'warning' | 'info';
  } | null>(null);

  const showTemporaryFeedback = (
    text: string,
    type: 'success' | 'warning' | 'info' = 'success'
  ) => {
    setStatusMessage({ text, type });
    setTimeout(() => {
      setStatusMessage(null);
    }, 3500);
  };

  const handleClose = () => {
    dispatch(setDevModalVisible(false));
  };

  const handleSwitchConfig = async (type: 'normal' | 'festival') => {
    if (activeConfigType === type && !switchingConfig) return;
    setSwitchingConfig(type);
    try {
      dispatch(setActiveConfigType(type));
      dispatch(setConfigType(type));
      await dispatch(fetchLayoutConfig()).unwrap();
      dispatch(fetchDoctors());
      showTemporaryFeedback(
        type === 'festival'
          ? 'Switched to Diwali Festival remote config!'
          : 'Switched to Clinical Normal remote config!'
      );
    } catch {
      showTemporaryFeedback(
        'Config fetch failed (simulated 500 error); restored from cache.',
        'warning'
      );
    } finally {
      setSwitchingConfig(null);
    }
  };

  const handleResetTakenSlots = async () => {
    setResettingSlots(true);
    try {
      await mockBackend.resetTakenSlots();
      await dispatch(fetchDoctors());
      await dispatch(fetchBookings());
      showTemporaryFeedback('All taken appointment slots have been cleared and released.');
    } catch {
      showTemporaryFeedback('Failed to reset taken slots.', 'warning');
    } finally {
      setResettingSlots(false);
    }
  };

  const handleResetBookings = async () => {
    try {
      await mockBackend.resetBookings();
      await dispatch(fetchBookings());
      showTemporaryFeedback('User booking history has been reset.');
    } catch {
      showTemporaryFeedback('Failed to reset bookings.', 'warning');
    }
  };

  const handleClearCache = async () => {
    try {
      await mockBackend.clearCachedConfig();
      showTemporaryFeedback('Cached layout config cleared from local storage.', 'info');
    } catch {
      showTemporaryFeedback('Failed to clear cached config.', 'warning');
    }
  };

  const handleRefreshAll = async () => {
    setRefreshingAll(true);
    try {
      await Promise.all([
        dispatch(fetchLayoutConfig()),
        dispatch(fetchDoctors()),
        dispatch(fetchPrescriptions()),
        dispatch(fetchBookings()),
      ]);
      showTemporaryFeedback('Refetched all remote configs, doctors, prescriptions & bookings.');
    } catch {
      showTemporaryFeedback('Completed refresh with network error fallback.', 'warning');
    } finally {
      setRefreshingAll(false);
    }
  };

  const handleResetAllDefaults = async () => {
    try {
      await mockBackend.resetAll();
      dispatch(resetDevState());
      dispatch(setConfigType('normal'));
      await Promise.all([
        dispatch(fetchLayoutConfig()),
        dispatch(fetchDoctors()),
        dispatch(fetchPrescriptions()),
        dispatch(fetchBookings()),
      ]);
      showTemporaryFeedback('All resilience settings and mock data reset to initial defaults.');
    } catch {
      showTemporaryFeedback('Reset encountered an error.', 'warning');
    }
  };

  const latencyOptions = [
    { label: '0ms (Fast)', value: 0 },
    { label: '300ms (Normal)', value: 300 },
    { label: '1000ms (1s)', value: 1000 },
    { label: '2500ms (Slow 3G)', value: 2500 },
  ];

  const languages: { code: AppLanguage; label: string; sub: string }[] = [
    { code: 'en', label: 'English', sub: 'Default' },
    { code: 'te', label: 'తెలుగు (Telugu)', sub: 'ఆంధ్ర & తెలంగాణ' },
    { code: 'hi', label: 'हिन्दी (Hindi)', sub: 'भारत' },
  ];

  return (
    <Modal
      visible={devModalVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
      statusBarTranslucent={true}
    >
      <View style={styles.modalRoot}>
        <Pressable
          style={styles.backdropPressable}
          onPress={handleClose}
          accessibilityLabel="Dismiss dev controls modal"
          accessibilityRole="button"
        />

        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.surface,
              borderTopLeftRadius: radii.xl,
              borderTopRightRadius: radii.xl,
              maxHeight: Math.min(screenHeight * 0.9, 740),
            },
          ]}
        >
          <View style={styles.handleContainer}>
            <View style={[styles.handleBar, { backgroundColor: colors.border }]} />
          </View>

          <View style={styles.sheetHeader}>
            <View style={styles.headerTitleContainer}>
              <View style={styles.titleRow}>
                <View
                  style={[
                    styles.tagBadge,
                    {
                      backgroundColor: colors.primaryLight,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <Ionicons name="construct-outline" size={13} color={colors.primary} />
                  <AccessibleText
                    variant="caption"
                    weight="700"
                    color={colors.primary}
                    style={{ marginLeft: 4, letterSpacing: 0.5 }}
                  >
                    DEV & RESILIENCE PANEL
                  </AccessibleText>
                </View>
              </View>

              <AccessibleText variant="h3" weight="800" style={{ marginTop: 2 }}>
                Tapza Care Resilience Control
              </AccessibleText>
              <AccessibleText
                variant="bodySm"
                color={colors.textSecondary}
                style={{ marginTop: 2 }}
              >
                Runtime remote config, latency, 500 error fallback & state testing
              </AccessibleText>
            </View>

            <AccessibleTouchable
              onPress={handleClose}
              accessibilityLabel="Close dev controls modal"
              accessibilityRole="button"
              style={[
                styles.closeButton,
                {
                  backgroundColor: colors.border,
                  borderRadius: radii.full,
                },
              ]}
            >
              <Ionicons name="close" size={20} color={colors.textPrimary} />
            </AccessibleTouchable>
          </View>

          {statusMessage && (
            <View
              style={[
                styles.feedbackBanner,
                {
                  backgroundColor:
                    statusMessage.type === 'success'
                      ? '#DCFCE7'
                      : statusMessage.type === 'warning'
                      ? '#FEF3C7'
                      : '#E0F2FE',
                  borderColor:
                    statusMessage.type === 'success'
                      ? '#86EFAC'
                      : statusMessage.type === 'warning'
                      ? '#FDE68A'
                      : '#BAE6FD',
                  borderRadius: radii.md,
                },
              ]}
            >
              <Ionicons
                name={
                  statusMessage.type === 'success'
                    ? 'checkmark-circle'
                    : statusMessage.type === 'warning'
                    ? 'alert-circle'
                    : 'information-circle'
                }
                size={18}
                color={
                  statusMessage.type === 'success'
                    ? '#15803D'
                    : statusMessage.type === 'warning'
                    ? '#B45309'
                    : '#0369A1'
                }
              />
              <AccessibleText
                variant="bodySm"
                weight="600"
                color={
                  statusMessage.type === 'success'
                    ? '#166534'
                    : statusMessage.type === 'warning'
                    ? '#92400E'
                    : '#075985'
                }
                style={{ flex: 1, marginLeft: spacing.xs }}
              >
                {statusMessage.text}
              </AccessibleText>
            </View>
          )}

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.scrollContainer,
              { paddingBottom: Math.max(insets.bottom, 16) + 20 },
            ]}
          >
            {isCached && (
              <View
                style={[
                  styles.cacheBanner,
                  {
                    backgroundColor: '#FEF3C7',
                    borderColor: '#FDE68A',
                    borderRadius: radii.md,
                    padding: spacing.md,
                    marginBottom: spacing.md,
                  },
                ]}
              >
                <Ionicons name="cloud-offline" size={22} color="#B45309" />
                <View style={{ marginLeft: spacing.sm, flex: 1 }}>
                  <AccessibleText variant="bodySm" weight="700" color="#B45309">
                    App is running on Cached Config
                  </AccessibleText>
                  <AccessibleText variant="caption" color="#92400E" style={{ marginTop: 2 }}>
                    Network 500 error simulated/detected; last good layout config seamlessly restored!
                  </AccessibleText>
                </View>
                <TouchableOpacity
                  onPress={handleClearCache}
                  style={[
                    styles.clearCacheBtn,
                    { backgroundColor: '#FDE68A', borderRadius: radii.sm },
                  ]}
                  activeOpacity={0.7}
                >
                  <AccessibleText variant="caption" weight="700" color="#78350F">
                    Clear Cache
                  </AccessibleText>
                </TouchableOpacity>
              </View>
            )}

            <View
              style={[
                styles.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderRadius: radii.lg,
                  padding: spacing.md,
                  marginBottom: spacing.md,
                },
              ]}
            >
              <View style={styles.cardHeaderRow}>
                <View style={styles.cardHeaderLeft}>
                  <View
                    style={[
                      styles.sectionIconBadge,
                      { backgroundColor: colors.primaryLight, borderRadius: radii.sm },
                    ]}
                  >
                    <Ionicons name="layers-outline" size={16} color={colors.primary} />
                  </View>
                  <AccessibleText variant="bodyLg" weight="800">
                    1. Remote Config Switch
                  </AccessibleText>
                </View>
                <AccessibleText variant="caption" color={colors.textSecondary} weight="600">
                  Schema v{config.version} • {config.sections.length} sections
                </AccessibleText>
              </View>

              <AccessibleText
                variant="bodySm"
                color={colors.textSecondary}
                style={{ marginTop: 4, marginBottom: spacing.md }}
              >
                Switch between normal clinic day and Diwali festival day with zero code deployment.
              </AccessibleText>

              <View style={styles.toggleRow}>
                <TouchableOpacity
                  onPress={() => handleSwitchConfig('normal')}
                  disabled={switchingConfig !== null}
                  style={[
                    styles.configButton,
                    {
                      borderColor:
                        activeConfigType === 'normal' ? colors.primary : colors.border,
                      backgroundColor:
                        activeConfigType === 'normal' ? colors.primaryLight : colors.surface,
                      borderRadius: radii.md,
                      padding: spacing.md,
                    },
                  ]}
                  activeOpacity={0.75}
                >
                  <View style={styles.configButtonTop}>
                    <Ionicons
                      name="calendar-outline"
                      size={22}
                      color={
                        activeConfigType === 'normal' ? colors.primary : colors.textSecondary
                      }
                    />
                    {activeConfigType === 'normal' && (
                      <Ionicons
                        name="checkmark-circle"
                        size={18}
                        color={colors.primary}
                        style={{ marginLeft: 'auto' }}
                      />
                    )}
                  </View>
                  <AccessibleText
                    variant="body"
                    weight={activeConfigType === 'normal' ? '800' : '600'}
                    color={activeConfigType === 'normal' ? colors.primary : colors.textPrimary}
                    style={{ marginTop: spacing.xs }}
                  >
                    Clinical Normal
                  </AccessibleText>
                  <AccessibleText
                    variant="caption"
                    color={colors.textSecondary}
                    style={{ marginTop: 2 }}
                  >
                    Calm teal palette, 6 standard clinic sections
                  </AccessibleText>
                  {switchingConfig === 'normal' && (
                    <ActivityIndicator
                      size="small"
                      color={colors.primary}
                      style={{ marginTop: spacing.xs }}
                    />
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleSwitchConfig('festival')}
                  disabled={switchingConfig !== null}
                  style={[
                    styles.configButton,
                    {
                      borderColor:
                        activeConfigType === 'festival' ? '#C2410C' : colors.border,
                      backgroundColor:
                        activeConfigType === 'festival' ? '#FFFBEB' : colors.surface,
                      borderRadius: radii.md,
                      padding: spacing.md,
                    },
                  ]}
                  activeOpacity={0.75}
                >
                  <View style={styles.configButtonTop}>
                    <Ionicons
                      name="sparkles"
                      size={22}
                      color={
                        activeConfigType === 'festival' ? '#C2410C' : colors.textSecondary
                      }
                    />
                    {activeConfigType === 'festival' && (
                      <Ionicons
                        name="checkmark-circle"
                        size={18}
                        color="#C2410C"
                        style={{ marginLeft: 'auto' }}
                      />
                    )}
                  </View>
                  <AccessibleText
                    variant="body"
                    weight={activeConfigType === 'festival' ? '800' : '600'}
                    color={activeConfigType === 'festival' ? '#C2410C' : colors.textPrimary}
                    style={{ marginTop: spacing.xs }}
                  >
                    Diwali Festival 🪔
                  </AccessibleText>
                  <AccessibleText
                    variant="caption"
                    color={colors.textSecondary}
                    style={{ marginTop: 2 }}
                  >
                    Saffron diya palette, festive offers & banner
                  </AccessibleText>
                  {switchingConfig === 'festival' && (
                    <ActivityIndicator
                      size="small"
                      color="#C2410C"
                      style={{ marginTop: spacing.xs }}
                    />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            <View
              style={[
                styles.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderRadius: radii.lg,
                  padding: spacing.md,
                  marginBottom: spacing.md,
                },
              ]}
            >
              <View style={styles.cardHeaderRow}>
                <View style={styles.cardHeaderLeft}>
                  <View
                    style={[
                      styles.sectionIconBadge,
                      { backgroundColor: colors.primaryLight, borderRadius: radii.sm },
                    ]}
                  >
                    <Ionicons name="speedometer-outline" size={16} color={colors.primary} />
                  </View>
                  <AccessibleText variant="bodyLg" weight="800">
                    2. Simulated Latency
                  </AccessibleText>
                </View>
                <AccessibleText variant="caption" color={colors.primary} weight="700">
                  {simulatedLatencyMs}ms active
                </AccessibleText>
              </View>

              <AccessibleText
                variant="bodySm"
                color={colors.textSecondary}
                style={{ marginTop: 4, marginBottom: spacing.md }}
              >
                Verify skeleton shimmer loaders and non-blocking optimistic UI under slow Indian 3G networks.
              </AccessibleText>

              <View style={styles.latencyOptions}>
                {latencyOptions.map((opt) => {
                  const isSelected = simulatedLatencyMs === opt.value;
                  return (
                    <TouchableOpacity
                      key={opt.value}
                      onPress={() => {
                        dispatch(setLatency(opt.value));
                        showTemporaryFeedback(
                          `Simulated latency set to ${opt.value}ms (${opt.label}).`,
                          'info'
                        );
                      }}
                      style={[
                        styles.latencyChip,
                        {
                          backgroundColor: isSelected ? colors.primary : colors.divider,
                          borderColor: isSelected ? colors.primary : colors.border,
                          borderRadius: radii.full,
                          paddingHorizontal: spacing.md,
                          paddingVertical: spacing.sm,
                        },
                      ]}
                      activeOpacity={0.7}
                    >
                      {isSelected && (
                        <Ionicons
                          name="checkmark"
                          size={14}
                          color={colors.onPrimary}
                          style={{ marginRight: 4 }}
                        />
                      )}
                      <AccessibleText
                        variant="bodySm"
                        weight={isSelected ? '700' : '500'}
                        color={isSelected ? colors.onPrimary : colors.textPrimary}
                      >
                        {opt.label}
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
                  borderColor: colors.border,
                  borderRadius: radii.lg,
                  padding: spacing.md,
                  marginBottom: spacing.md,
                },
              ]}
            >
              <View style={styles.cardHeaderRow}>
                <View style={styles.cardHeaderLeft}>
                  <View
                    style={[
                      styles.sectionIconBadge,
                      { backgroundColor: colors.primaryLight, borderRadius: radii.sm },
                    ]}
                  >
                    <Ionicons
                      name="shield-checkmark-outline"
                      size={16}
                      color={colors.primary}
                    />
                  </View>
                  <AccessibleText variant="bodyLg" weight="800">
                    3. Network Resilience Switches
                  </AccessibleText>
                </View>
              </View>

              <View style={[styles.switchRow, { marginTop: spacing.sm }]}>
                <View style={{ flex: 1, marginRight: spacing.md }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <AccessibleText variant="body" weight="700">
                      Simulate Server 500 Error
                    </AccessibleText>
                    <View
                      style={[
                        styles.statusTag,
                        {
                          backgroundColor: simulateFailure ? '#FEE2E2' : '#F3F4F6',
                          borderColor: simulateFailure ? '#FCA5A5' : '#E5E7EB',
                        },
                      ]}
                    >
                      <AccessibleText
                        variant="caption"
                        weight="700"
                        color={simulateFailure ? '#DC2626' : '#6B7280'}
                      >
                        {simulateFailure ? 'ACTIVE (500)' : 'OFF (200 OK)'}
                      </AccessibleText>
                    </View>
                  </View>
                  <AccessibleText
                    variant="caption"
                    color={colors.textSecondary}
                    style={{ marginTop: 2 }}
                  >
                    Triggers 500 network error to test error banners and automatic offline cache fallback.
                  </AccessibleText>
                </View>

                <Switch
                  value={simulateFailure}
                  onValueChange={() => {
                    dispatch(toggleFailure());
                    showTemporaryFeedback(
                      !simulateFailure
                        ? 'Simulated 500 error activated. Next API requests will fail.'
                        : 'Simulated 500 error deactivated.',
                      !simulateFailure ? 'warning' : 'info'
                    );
                  }}
                  trackColor={{ false: colors.border, true: colors.error }}
                  thumbColor={simulateFailure ? '#FFFFFF' : '#F3F4F6'}
                />
              </View>

              <View
                style={[
                  styles.divider,
                  { backgroundColor: colors.divider, marginVertical: spacing.md },
                ]}
              />

              <View style={styles.switchRow}>
                <View style={{ flex: 1, marginRight: spacing.md }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <AccessibleText variant="body" weight="700">
                      Simulate Empty State
                    </AccessibleText>
                    <View
                      style={[
                        styles.statusTag,
                        {
                          backgroundColor: simulateEmpty ? '#FEF3C7' : '#F3F4F6',
                          borderColor: simulateEmpty ? '#FCD34D' : '#E5E7EB',
                        },
                      ]}
                    >
                      <AccessibleText
                        variant="caption"
                        weight="700"
                        color={simulateEmpty ? '#D97706' : '#6B7280'}
                      >
                        {simulateEmpty ? 'ACTIVE (EMPTY)' : 'OFF (NORMAL)'}
                      </AccessibleText>
                    </View>
                  </View>
                  <AccessibleText
                    variant="caption"
                    color={colors.textSecondary}
                    style={{ marginTop: 2 }}
                  >
                    Returns empty doctors list, slots and prescriptions to verify zero-state screens.
                  </AccessibleText>
                </View>

                <Switch
                  value={simulateEmpty}
                  onValueChange={() => {
                    dispatch(toggleEmpty());
                    showTemporaryFeedback(
                      !simulateEmpty
                        ? 'Simulated empty state activated.'
                        : 'Simulated empty state deactivated.',
                      'info'
                    );
                  }}
                  trackColor={{ false: colors.border, true: colors.warning }}
                  thumbColor={simulateEmpty ? '#FFFFFF' : '#F3F4F6'}
                />
              </View>
            </View>

            <View
              style={[
                styles.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderRadius: radii.lg,
                  padding: spacing.md,
                  marginBottom: spacing.md,
                },
              ]}
            >
              <View style={styles.cardHeaderRow}>
                <View style={styles.cardHeaderLeft}>
                  <View
                    style={[
                      styles.sectionIconBadge,
                      { backgroundColor: colors.primaryLight, borderRadius: radii.sm },
                    ]}
                  >
                    <Ionicons name="language-outline" size={16} color={colors.primary} />
                  </View>
                  <AccessibleText variant="bodyLg" weight="800">
                    4. Patient Language Preference
                  </AccessibleText>
                </View>
                <AccessibleText variant="caption" color={colors.primary} weight="700">
                  {language.toUpperCase()}
                </AccessibleText>
              </View>

              <AccessibleText
                variant="bodySm"
                color={colors.textSecondary}
                style={{ marginTop: 4, marginBottom: spacing.md }}
              >
                Hyderabad & Vijayawada clinic families prefer Telugu or Hindi for consultations and prescriptions.
              </AccessibleText>

              <View style={styles.langRow}>
                {languages.map((item) => {
                  const isSelected = language === item.code;
                  return (
                    <TouchableOpacity
                      key={item.code}
                      onPress={() => {
                        dispatch(setLanguage(item.code));
                        showTemporaryFeedback(`Language switched to ${item.label}.`, 'info');
                      }}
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
                        weight={isSelected ? '800' : '500'}
                        color={isSelected ? colors.primary : colors.textPrimary}
                      >
                        {item.label}
                      </AccessibleText>
                      <AccessibleText
                        variant="caption"
                        color={colors.textSecondary}
                        style={{ marginTop: 2 }}
                      >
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
                  borderColor: colors.border,
                  borderRadius: radii.lg,
                  padding: spacing.md,
                  marginBottom: spacing.lg,
                },
              ]}
            >
              <View style={styles.cardHeaderRow}>
                <View style={styles.cardHeaderLeft}>
                  <View
                    style={[
                      styles.sectionIconBadge,
                      { backgroundColor: colors.primaryLight, borderRadius: radii.sm },
                    ]}
                  >
                    <Ionicons name="refresh-circle-outline" size={18} color={colors.primary} />
                  </View>
                  <AccessibleText variant="bodyLg" weight="800">
                    5. Mock State Utilities
                  </AccessibleText>
                </View>
              </View>

              <AccessibleText
                variant="bodySm"
                color={colors.textSecondary}
                style={{ marginTop: 4, marginBottom: spacing.md }}
              >
                Reset slot reservations, clear appointments, or re-fetch all backend endpoints.
              </AccessibleText>

              <View style={styles.actionGrid}>
                <TouchableOpacity
                  onPress={handleResetTakenSlots}
                  disabled={resettingSlots}
                  style={[
                    styles.utilityButton,
                    {
                      borderColor: colors.border,
                      backgroundColor: colors.surface,
                      borderRadius: radii.md,
                      padding: spacing.sm,
                    },
                  ]}
                  activeOpacity={0.7}
                >
                  <Ionicons name="time-outline" size={18} color={colors.primary} />
                  <AccessibleText
                    variant="bodySm"
                    weight="700"
                    color={colors.textPrimary}
                    style={{ marginTop: 4 }}
                  >
                    Reset Taken Slots
                  </AccessibleText>
                  <AccessibleText variant="caption" color={colors.textSecondary}>
                    Make all slots bookable
                  </AccessibleText>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleResetBookings}
                  style={[
                    styles.utilityButton,
                    {
                      borderColor: colors.border,
                      backgroundColor: colors.surface,
                      borderRadius: radii.md,
                      padding: spacing.sm,
                    },
                  ]}
                  activeOpacity={0.7}
                >
                  <Ionicons name="trash-outline" size={18} color="#D97706" />
                  <AccessibleText
                    variant="bodySm"
                    weight="700"
                    color={colors.textPrimary}
                    style={{ marginTop: 4 }}
                  >
                    Reset Bookings
                  </AccessibleText>
                  <AccessibleText variant="caption" color={colors.textSecondary}>
                    Clear user visits history
                  </AccessibleText>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleRefreshAll}
                  disabled={refreshingAll}
                  style={[
                    styles.utilityButton,
                    {
                      borderColor: colors.primary,
                      backgroundColor: colors.primaryLight,
                      borderRadius: radii.md,
                      padding: spacing.sm,
                    },
                  ]}
                  activeOpacity={0.7}
                >
                  {refreshingAll ? (
                    <ActivityIndicator size="small" color={colors.primary} />
                  ) : (
                    <Ionicons name="reload-outline" size={18} color={colors.primary} />
                  )}
                  <AccessibleText
                    variant="bodySm"
                    weight="700"
                    color={colors.primary}
                    style={{ marginTop: 4 }}
                  >
                    Refetch All
                  </AccessibleText>
                  <AccessibleText variant="caption" color={colors.textSecondary}>
                    Config, doctors, scripts
                  </AccessibleText>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleResetAllDefaults}
                  style={[
                    styles.utilityButton,
                    {
                      borderColor: colors.border,
                      backgroundColor: colors.surface,
                      borderRadius: radii.md,
                      padding: spacing.sm,
                    },
                  ]}
                  activeOpacity={0.7}
                >
                  <Ionicons name="power-outline" size={18} color="#EF4444" />
                  <AccessibleText
                    variant="bodySm"
                    weight="700"
                    color="#EF4444"
                    style={{ marginTop: 4 }}
                  >
                    Reset Defaults
                  </AccessibleText>
                  <AccessibleText variant="caption" color={colors.textSecondary}>
                    Restore factory settings
                  </AccessibleText>
                </TouchableOpacity>
              </View>
            </View>

            <Button
              title="Done & Close Panel"
              variant="primary"
              size="lg"
              onPress={handleClose}
              style={{ width: '100%', marginBottom: spacing.md }}
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdropPressable: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  sheet: {
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 24,
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  handleBar: {
    width: 44,
    height: 5,
    borderRadius: 2.5,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  headerTitleContainer: {
    flex: 1,
    marginRight: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  tagBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  closeButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedbackBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  card: {
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  sectionIconBadge: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  cacheBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  clearCacheBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginLeft: 8,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 12,
  },
  configButton: {
    flex: 1,
    borderWidth: 1.5,
  },
  configButtonTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  latencyOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  latencyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusTag: {
    marginLeft: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  divider: {
    height: 1,
  },
  langRow: {
    flexDirection: 'row',
    gap: 8,
  },
  langButton: {
    flex: 1,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  utilityButton: {
    flexBasis: '48%',
    flexGrow: 1,
    borderWidth: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
});
