import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Doctor, Slot } from '../api/types';
import { mockBackend } from '../api/mockBackend';

interface DoctorsState {
  doctors: Doctor[];
  selectedDoctor: Doctor | null;
  slotsByDate: Record<string, Slot[]>;
  doctorsStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  slotsStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: DoctorsState = {
  doctors: [],
  selectedDoctor: null,
  slotsByDate: {},
  doctorsStatus: 'idle',
  slotsStatus: 'idle',
  error: null,
};

export const fetchDoctors = createAsyncThunk<Doctor[], void, { rejectValue: string }>(
  'doctors/fetchDoctors',
  async (_, { rejectWithValue }) => {
    try {
      const data = await mockBackend.getDoctors();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to fetch doctors');
    }
  }
);

export const fetchSlots = createAsyncThunk<
  { key: string; slots: Slot[] },
  { doctorId: string; dateStr: string },
  { rejectValue: string }
>('doctors/fetchSlots', async ({ doctorId, dateStr }, { rejectWithValue }) => {
  try {
    const slots = await mockBackend.getSlots(doctorId, dateStr);
    return { key: `${doctorId}_${dateStr}`, slots };
  } catch (err: any) {
    return rejectWithValue(err.message || 'Failed to fetch appointment slots');
  }
});

const doctorsSlice = createSlice({
  name: 'doctors',
  initialState,
  reducers: {
    selectDoctor: (state, action: PayloadAction<Doctor | null>) => {
      state.selectedDoctor = action.payload;
    },
    markSlotLocallyBooked: (state, action: PayloadAction<{ key: string; slotId: string }>) => {
      const { key, slotId } = action.payload;
      if (state.slotsByDate[key]) {
        state.slotsByDate[key] = state.slotsByDate[key].map((s) =>
          s.id === slotId ? { ...s, available: false } : s
        );
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctors.pending, (state) => {
        state.doctorsStatus = 'loading';
        state.error = null;
      })
      .addCase(fetchDoctors.fulfilled, (state, action) => {
        state.doctorsStatus = 'succeeded';
        state.doctors = action.payload;
      })
      .addCase(fetchDoctors.rejected, (state, action) => {
        state.doctorsStatus = 'failed';
        state.error = action.payload || 'Failed to load doctors';
      })
      .addCase(fetchSlots.pending, (state) => {
        state.slotsStatus = 'loading';
      })
      .addCase(fetchSlots.fulfilled, (state, action) => {
        state.slotsStatus = 'succeeded';
        state.slotsByDate[action.payload.key] = action.payload.slots;
      })
      .addCase(fetchSlots.rejected, (state, action) => {
        state.slotsStatus = 'failed';
        state.error = action.payload || 'Failed to load slots';
      });
  },
});

export const { selectDoctor, markSlotLocallyBooked } = doctorsSlice.actions;
export default doctorsSlice.reducer;
