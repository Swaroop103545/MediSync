import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { mockBackend, MockBackendSettings } from '../api/mockBackend';

export type AppLanguage = 'en' | 'te' | 'hi';

interface DevState {
  simulatedLatencyMs: number;
  simulateFailure: boolean;
  simulateEmpty: boolean;
  activeConfigType: 'normal' | 'festival';
  language: AppLanguage;
  devModalVisible: boolean;
}

const initialState: DevState = {
  simulatedLatencyMs: 300,
  simulateFailure: false,
  simulateEmpty: false,
  activeConfigType: 'normal',
  language: 'en',
  devModalVisible: false,
};

const devSlice = createSlice({
  name: 'dev',
  initialState,
  reducers: {
    setLatency: (state, action: PayloadAction<number>) => {
      state.simulatedLatencyMs = action.payload;
      mockBackend.setSettings({ simulatedLatencyMs: action.payload });
    },
    toggleFailure: (state) => {
      state.simulateFailure = !state.simulateFailure;
      mockBackend.setSettings({ simulateFailure: state.simulateFailure });
    },
    toggleEmpty: (state) => {
      state.simulateEmpty = !state.simulateEmpty;
      mockBackend.setSettings({ simulateEmpty: state.simulateEmpty });
    },
    setActiveConfigType: (state, action: PayloadAction<'normal' | 'festival'>) => {
      state.activeConfigType = action.payload;
      mockBackend.setSettings({ activeConfigType: action.payload });
    },
    setLanguage: (state, action: PayloadAction<AppLanguage>) => {
      state.language = action.payload;
    },
    setDevModalVisible: (state, action: PayloadAction<boolean>) => {
      state.devModalVisible = action.payload;
    },
    resetDevState: (state) => {
      state.simulatedLatencyMs = 300;
      state.simulateFailure = false;
      state.simulateEmpty = false;
      state.activeConfigType = 'normal';
      mockBackend.setSettings({
        simulatedLatencyMs: 300,
        simulateFailure: false,
        simulateEmpty: false,
        activeConfigType: 'normal',
      });
    },
  },
});

export const {
  setLatency,
  toggleFailure,
  toggleEmpty,
  setActiveConfigType,
  setLanguage,
  setDevModalVisible,
  resetDevState,
} = devSlice.actions;

export default devSlice.reducer;
