import React from 'react';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { store } from './src/store';
import { ThemeProvider, useAppTheme } from './src/theme/ThemeContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import { DevControlsModal } from './src/components/common/DevControlsModal';

const AppContent: React.FC = () => {
  const { isFestival } = useAppTheme();
  return (
    <>
      <StatusBar style={isFestival ? 'light' : 'light'} />
      <RootNavigator />
      <DevControlsModal />
    </>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <SafeAreaProvider>
          <AppContent />
        </SafeAreaProvider>
      </ThemeProvider>
    </Provider>
  );
}
