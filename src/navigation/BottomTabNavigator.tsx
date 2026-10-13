import React from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector } from '../store';
import { useAppTheme } from '../theme/ThemeContext';
import { useTranslation } from '../localization';
import { MainTabParamList } from './types';
import { HomeScreen } from '../screens/HomeScreen';
import { BookingsScreen } from '../screens/BookingsScreen';
import { PrescriptionsScreen } from '../screens/PrescriptionsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

const getIconName = (configuredIcon: string, focused: boolean): keyof typeof Ionicons.glyphMap => {
  switch (configuredIcon) {
    case 'home':
      return focused ? 'home' : 'home-outline';
    case 'calendar':
      return focused ? 'calendar' : 'calendar-outline';
    case 'document-text':
      return focused ? 'document-text' : 'document-text-outline';
    case 'sparkles':
      return focused ? 'sparkles' : 'sparkles-outline';
    case 'person':
    default:
      return focused ? 'person' : 'person-outline';
  }
};

export const BottomTabNavigator: React.FC = () => {
  const { colors, minTouchTarget } = useAppTheme();
  const { t } = useTranslation();
  const tabsConfig = useAppSelector((state) => state.config.data.tabs);

  const getLocalizedTabLabel = (screen: string, fallback: string) => {
    switch (screen) {
      case 'home':
        return t.tabs.home;
      case 'bookings':
        return t.tabs.bookings;
      case 'prescriptions':
        return t.tabs.prescriptions;
      case 'profile':
        return t.tabs.profile;
      default:
        return fallback;
    }
  };

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth * 2,
          height: Math.max(minTouchTarget + 18, 64),
          paddingBottom: 10,
          paddingTop: 8,
          elevation: 12,
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          letterSpacing: 0.2,
        },
      }}
    >
      {tabsConfig.map((tab) => {
        let component = HomeScreen;
        if (tab.screen === 'bookings') component = BookingsScreen;
        else if (tab.screen === 'prescriptions') component = PrescriptionsScreen;
        else if (tab.screen === 'profile') component = ProfileScreen;

        const localizedLabel = getLocalizedTabLabel(tab.screen, tab.label);

        return (
          <Tab.Screen
            key={tab.id}
            name={tab.screen}
            component={component}
            options={{
              tabBarLabel: localizedLabel,
              tabBarIcon: ({ focused, color }) => (
                <Ionicons
                  name={getIconName(tab.icon, focused)}
                  size={24}
                  color={color}
                />
              ),
            }}
          />
        );
      })}
    </Tab.Navigator>
  );
};

