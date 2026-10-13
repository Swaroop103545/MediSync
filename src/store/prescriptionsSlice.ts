import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MedicineTiming, Prescription } from '../api/types';
import { mockBackend } from '../api/mockBackend';

const DOSES_STORAGE_KEY_PREFIX = '@tapza_care:taken_doses_';

export interface DoseKeyParams {
  date: string;         // YYYY-MM-DD
  prescriptionId: string;
  medicineId: string;
  timing: MedicineTiming;
}

export const getDoseStorageKey = ({
  date,
  prescriptionId,
  medicineId,
  timing,
}: DoseKeyParams): string => {
  return `${date}_${prescriptionId}_${medicineId}_${timing}`;
};

interface PrescriptionsState {
  prescriptions: Prescription[];
  selectedPrescription: Prescription | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  takenDoses: Record<string, boolean>;
}

const initialState: PrescriptionsState = {
  prescriptions: [],
  selectedPrescription: null,
  status: 'idle',
  error: null,
  takenDoses: {},
};

export const fetchPrescriptions = createAsyncThunk<
  Prescription[],
  void,
  { rejectValue: string }
>('prescriptions/fetchPrescriptions', async (_, { rejectWithValue }) => {
  try {
    return await mockBackend.getPrescriptions();
  } catch (err: any) {
    return rejectWithValue(err.message || 'Failed to fetch prescriptions');
  }
});

export const loadTakenDosesForDate = createAsyncThunk<
  Record<string, boolean>,
  string,
  { rejectValue: string }
>('prescriptions/loadTakenDoses', async (dateStr) => {
  try {
    const raw = await AsyncStorage.getItem(`${DOSES_STORAGE_KEY_PREFIX}${dateStr}`);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // fallback
  }
  return {};
});

export const toggleDoseTakenAsync = createAsyncThunk<
  { key: string; taken: boolean; date: string },
  DoseKeyParams,
  { state: { prescriptions: PrescriptionsState } }
>('prescriptions/toggleDoseTaken', async (params, { getState }) => {
  const key = getDoseStorageKey(params);
  const currentTaken = !!getState().prescriptions.takenDoses[key];
  const newTaken = !currentTaken;

  try {
    const storageKey = `${DOSES_STORAGE_KEY_PREFIX}${params.date}`;
    const raw = await AsyncStorage.getItem(storageKey);
    const existing = raw ? JSON.parse(raw) : {};
    existing[key] = newTaken;
    await AsyncStorage.setItem(storageKey, JSON.stringify(existing));
  } catch {
    // ignore
  }

  return { key, taken: newTaken, date: params.date };
});

const prescriptionsSlice = createSlice({
  name: 'prescriptions',
  initialState,
  reducers: {
    selectPrescription: (state, action: PayloadAction<Prescription | null>) => {
      state.selectedPrescription = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPrescriptions.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPrescriptions.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.prescriptions = action.payload;
      })
      .addCase(fetchPrescriptions.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to load prescriptions';
      })
      .addCase(loadTakenDosesForDate.fulfilled, (state, action) => {
        state.takenDoses = { ...state.takenDoses, ...action.payload };
      })
      .addCase(toggleDoseTakenAsync.fulfilled, (state, action) => {
        state.takenDoses[action.payload.key] = action.payload.taken;
      });
  },
});

export const { selectPrescription } = prescriptionsSlice.actions;
export default prescriptionsSlice.reducer;
