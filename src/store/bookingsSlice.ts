import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Booking } from '../api/types';
import { mockBackend } from '../api/mockBackend';

interface BookingsState {
  bookings: Booking[];
  optimisticBooking: Booking | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  bookingActionStatus: 'idle' | 'submitting' | 'confirmed' | 'failed';
  error: string | null;
  latestConfirmedBooking: Booking | null;
}

const initialState: BookingsState = {
  bookings: [],
  optimisticBooking: null,
  status: 'idle',
  bookingActionStatus: 'idle',
  error: null,
  latestConfirmedBooking: null,
};

export const fetchBookings = createAsyncThunk<Booking[], void, { rejectValue: string }>(
  'bookings/fetchBookings',
  async (_, { rejectWithValue }) => {
    try {
      return await mockBackend.getBookings();
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to load booking history');
    }
  }
);

export const submitBooking = createAsyncThunk<
  Booking,
  {
    doctorId: string;
    doctorName: string;
    specialty: string;
    slotId: string;
    date: string;
    startsAt: string;
    endsAt: string;
    feeInr: number;
    clinicName: string;
  },
  { rejectValue: { message: string; isConflict: boolean } }
>(
  'bookings/submitBooking',
  async (params, { rejectWithValue }) => {
    try {
      const confirmed = await mockBackend.createBooking({
        doctorId: params.doctorId,
        slotId: params.slotId,
        date: params.date,
        startsAt: params.startsAt,
        endsAt: params.endsAt,
      });
      return confirmed;
    } catch (err: any) {
      const isConflict =
        err?.status === 409 ||
        err?.isConflict === true ||
        (err?.message && err.message.includes('409'));
      return rejectWithValue({
        message: err?.message || 'Booking failed. Please try again.',
        isConflict: Boolean(isConflict),
      });
    }
  }
);

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    startOptimisticBooking: (
      state,
      action: PayloadAction<{
        doctorId: string;
        doctorName: string;
        specialty: string;
        slotId: string;
        date: string;
        startsAt: string;
        endsAt: string;
        feeInr: number;
        clinicName: string;
      }>
    ) => {
      const tempId = `optimistic-${Date.now()}`;
      const optimistic: Booking = {
        id: tempId,
        ...action.payload,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };
      state.optimisticBooking = optimistic;
      state.bookingActionStatus = 'submitting';
      state.bookings = [optimistic, ...state.bookings.filter((b) => b.id !== tempId)];
      state.error = null;
    },
    clearBookingState: (state) => {
      state.bookingActionStatus = 'idle';
      state.error = null;
      state.latestConfirmedBooking = null;
      state.optimisticBooking = null;
    },
    cancelBooking: (state, action: PayloadAction<string>) => {
      state.bookings = state.bookings.map((b) =>
        b.id === action.payload ? { ...b, status: 'cancelled' } : b
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookings.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.bookings = action.payload;
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to load bookings';
      })
      // Submit Booking: reconcile optimistic booking
      .addCase(submitBooking.pending, (state) => {
        state.bookingActionStatus = 'submitting';
      })
      .addCase(submitBooking.fulfilled, (state, action) => {
        state.bookingActionStatus = 'confirmed';
        state.latestConfirmedBooking = action.payload;
        if (state.optimisticBooking) {
          state.bookings = state.bookings.map((b) =>
            b.id === state.optimisticBooking?.id ? action.payload : b
          );
          state.optimisticBooking = null;
        } else {
          state.bookings = [action.payload, ...state.bookings.filter((b) => b.id !== action.payload.id)];
        }
      })
      .addCase(submitBooking.rejected, (state, action) => {
        state.bookingActionStatus = 'failed';
        state.error = action.payload?.message || 'Booking failed';
        if (state.optimisticBooking) {
          state.bookings = state.bookings.filter((b) => b.id !== state.optimisticBooking?.id);
          state.optimisticBooking = null;
        }
      });
  },
});

export const { startOptimisticBooking, clearBookingState, cancelBooking } = bookingsSlice.actions;
export default bookingsSlice.reducer;
