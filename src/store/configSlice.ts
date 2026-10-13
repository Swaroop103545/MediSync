import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LayoutConfig } from '../api/types';
import { mockBackend } from '../api/mockBackend';
import { NORMAL_LAYOUT_CONFIG } from '../api/configs/normalConfig';

interface ConfigState {
  data: LayoutConfig;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  isFromCache: boolean;
  activeConfigType: 'normal' | 'festival';
}

const initialState: ConfigState = {
  data: NORMAL_LAYOUT_CONFIG,
  status: 'idle',
  error: null,
  isFromCache: false,
  activeConfigType: 'normal',
};

export const fetchLayoutConfig = createAsyncThunk<
  { config: LayoutConfig; isFromCache: boolean },
  void,
  { rejectValue: string }
>('config/fetchLayoutConfig', async (_, { rejectWithValue }) => {
  try {
    const config = await mockBackend.getConfig();
    return { config, isFromCache: false };
  } catch (err: any) {
    // Resilience: Fallback to last good cached config
    const cached = await mockBackend.getCachedConfig();
    if (cached) {
      return { config: cached, isFromCache: true };
    }
    return rejectWithValue(err.message || 'Failed to fetch layout configuration');
  }
});

const configSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    setConfigType: (state, action: PayloadAction<'normal' | 'festival'>) => {
      state.activeConfigType = action.payload;
      mockBackend.setSettings({ activeConfigType: action.payload });
    },
    resetConfigError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLayoutConfig.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchLayoutConfig.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload.config;
        state.isFromCache = action.payload.isFromCache;
        state.error = null;
      })
      .addCase(fetchLayoutConfig.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to load configuration';
      });
  },
});

export const { setConfigType, resetConfigError } = configSlice.actions;
export default configSlice.reducer;
