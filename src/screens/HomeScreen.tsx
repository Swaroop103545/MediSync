import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchLayoutConfig } from '../store/configSlice';
import { fetchDoctors } from '../store/doctorsSlice';
import { fetchPrescriptions } from '../store/prescriptionsSlice';
import { fetchBookings } from '../store/bookingsSlice';
import { useAppTheme } from '../theme/ThemeContext';
import { Doctor, ServiceItem, QuickActionItem, CategoryChipItem } from '../api/types';
import { Header } from '../components/common/Header';
import { SectionRenderer } from '../components/sections/SectionRenderer';
import { FullHomeSkeleton } from '../components/common/Skeletons';
import { ErrorState } from '../components/common/ErrorState';
import { SlotBottomSheet } from '../components/booking/SlotBottomSheet';
import { BookingSuccessModal } from '../components/booking/BookingSuccessModal';
import { RootStackParamList } from '../navigation/types';
import { useTranslation } from '../localization';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const HomeScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const { colors } = useAppTheme();
  const { language } = useTranslation();

  const config = useAppSelector((state) => state.config.data);
  const configStatus = useAppSelector((state) => state.config.status);
  const configError = useAppSelector((state) => state.config.error);
  const doctors = useAppSelector((state) => state.doctors.doctors);
  const latestConfirmedBooking = useAppSelector(
    (state) => state.bookings.latestConfirmedBooking
  );

  const scrollY = useRef(new Animated.Value(0)).current;
  const [refreshing, setRefreshing] = useState(false);

  // Booking bottom sheet state
  const [sheetVisible, setSheetVisible] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedServiceTitle, setSelectedServiceTitle] = useState<string | undefined>();
  const [successModalVisible, setSuccessModalVisible] = useState(false);

  useEffect(() => {
    dispatch(fetchLayoutConfig());
    dispatch(fetchDoctors());
    dispatch(fetchPrescriptions());
    dispatch(fetchBookings());
  }, [dispatch]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([
      dispatch(fetchLayoutConfig()),
      dispatch(fetchDoctors()),
      dispatch(fetchPrescriptions()),
      dispatch(fetchBookings()),
    ]);
    setRefreshing(false);
  };

  const handleOpenBookingForDoctor = (doc: Doctor) => {
    setSelectedDoctor(doc);
    setSelectedServiceTitle(undefined);
    setSheetVisible(true);
  };

  const handleOpenBookingForService = (service: ServiceItem) => {
    // Pick first doctor or default physician
    const doc = doctors[0] || null;
    setSelectedDoctor(doc);
    setSelectedServiceTitle(service.name);
    setSheetVisible(true);
  };

  const handleQuickAction = (action: QuickActionItem) => {
    if (action.id === 'qa-1') {
      // Tapza "Book Visit" quick action opens the booking sheet directly
      if (doctors.length > 0) {
        handleOpenBookingForDoctor(doctors[0]);
        return;
      }
    }
    if (action.screenTarget === 'bookings') {
      (navigation as any).navigate('bookings');
    } else if (action.screenTarget === 'prescriptions') {
      (navigation as any).navigate('prescriptions');
    } else if (action.screenTarget === 'profile') {
      (navigation as any).navigate('profile');
    }
  };

  const handleOfferPress = () => {
    if (doctors.length > 0) {
      handleOpenBookingForDoctor(doctors[0]);
    }
  };

  const handleBookingSuccess = () => {
    setSheetVisible(false);
    setSuccessModalVisible(true);
  };

  const handleDismissSuccess = () => {
    setSuccessModalVisible(false);
  };

  const handleViewBookings = () => {
    setSuccessModalVisible(false);
    (navigation as any).navigate('bookings');
  };

  if (configStatus === 'loading' && (!config || !config.sections)) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        <Header scrollY={scrollY} />
        <FullHomeSkeleton />
      </View>
    );
  }

  if (configStatus === 'failed' && (!config || !config.sections)) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        <Header scrollY={scrollY} />
        <ErrorState
          title={
            language === 'te'
              ? 'హోమ్ లేఅవుట్ లోడ్ చేయడం సాధ్యం కాలేదు'
              : language === 'hi'
                ? 'होम लेआउट लोड नहीं हो सका'
                : 'Could Not Load Home Layout'
          }
          message={
            configError ||
            (language === 'te'
              ? 'గేట్‌వే కనెక్షన్ విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.'
              : language === 'hi'
                ? 'गेटवे कनेक्शन विफल रहा। कृपया पुन: प्रयास करें।'
                : 'Gateway connection failed. Please retry.')
          }
          onRetry={handleRefresh}
        />
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Header
        scrollY={scrollY}
        onProfilePress={() => (navigation as any).navigate('profile')}
      />

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        contentContainerStyle={styles.scrollContent}
      >
        {config.sections.map((section, index) => (
          <SectionRenderer
            key={section.id}
            section={section}
            sectionIndex={index}
            scrollY={scrollY}
            onBookPress={() => {
              if (doctors.length > 0) {
                handleOpenBookingForDoctor(doctors[0]);
              }
            }}
            onSelectDoctor={handleOpenBookingForDoctor}
            onSelectService={handleOpenBookingForService}
            onActionPress={handleQuickAction}
            onOfferPress={handleOfferPress}
          />
        ))}

        <View style={{ height: 40 }} />
      </Animated.ScrollView>

      <SlotBottomSheet
        visible={sheetVisible}
        doctor={selectedDoctor}
        serviceTitle={selectedServiceTitle}
        onClose={() => setSheetVisible(false)}
        onBookingSuccess={handleBookingSuccess}
      />

      <BookingSuccessModal
        visible={successModalVisible}
        booking={latestConfirmedBooking}
        onDismiss={handleDismissSuccess}
        onViewBookings={handleViewBookings}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 12,
  },
});
