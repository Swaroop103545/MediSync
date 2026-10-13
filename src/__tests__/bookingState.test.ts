import bookingsReducer, {
  startOptimisticBooking,
  submitBooking,
  cancelBooking,
  clearBookingState,
} from '../store/bookingsSlice';
import { Booking } from '../api/types';

describe('Booking State & Optimistic Updates', () => {
  const initialState = {
    bookings: [] as Booking[],
    optimisticBooking: null as Booking | null,
    status: 'idle' as const,
    bookingActionStatus: 'idle' as const,
    error: null as string | null,
    latestConfirmedBooking: null as Booking | null,
  };

  test('startOptimisticBooking immediately adds booking to list with submitting status', () => {
    const payload = {
      doctorId: 'doc-1',
      doctorName: 'Dr. V. Ramana Rao',
      specialty: 'Senior Consultant Physician',
      slotId: 'slot-doc-1-2026-10-14-1',
      date: '2026-10-14',
      startsAt: '09:30 AM',
      endsAt: '10:00 AM',
      feeInr: 600,
      clinicName: 'Tapza Clinic — Jubilee Hills, Hyderabad',
    };

    const state = bookingsReducer(initialState, startOptimisticBooking(payload));

    expect(state.bookingActionStatus).toBe('submitting');
    expect(state.bookings.length).toBe(1);
    expect(state.bookings[0].doctorId).toBe('doc-1');
    expect(state.bookings[0].doctorName).toBe('Dr. V. Ramana Rao');
    expect(state.optimisticBooking).not.toBeNull();
  });

  test('submitBooking.fulfilled reconciles optimistic booking with confirmed backend booking', () => {
    // State with an optimistic booking
    const optimisticBooking: Booking = {
      id: 'optimistic-123',
      doctorId: 'doc-1',
      doctorName: 'Dr. V. Ramana Rao',
      specialty: 'Senior Consultant Physician',
      slotId: 'slot-1',
      date: '2026-10-14',
      startsAt: '09:30 AM',
      endsAt: '10:00 AM',
      feeInr: 600,
      clinicName: 'Tapza Clinic — Jubilee Hills, Hyderabad',
      status: 'confirmed',
      createdAt: '2026-10-14T09:00:00.000Z',
    };

    const stateWithOptimistic = {
      ...initialState,
      bookings: [optimisticBooking],
      optimisticBooking,
      bookingActionStatus: 'submitting' as const,
    };

    const confirmedBackendBooking: Booking = {
      ...optimisticBooking,
      id: 'booking-real-999', // Real ID from server
    };

    const nextState = bookingsReducer(
      stateWithOptimistic,
      submitBooking.fulfilled(confirmedBackendBooking, 'req-id', {
        doctorId: 'doc-1',
        doctorName: 'Dr. V. Ramana Rao',
        specialty: 'Senior Consultant Physician',
        slotId: 'slot-1',
        date: '2026-10-14',
        startsAt: '09:30 AM',
        endsAt: '10:00 AM',
        feeInr: 600,
        clinicName: 'Tapza Clinic',
      })
    );

    expect(nextState.bookingActionStatus).toBe('confirmed');
    expect(nextState.optimisticBooking).toBeNull();
    expect(nextState.bookings.length).toBe(1);
    expect(nextState.bookings[0].id).toBe('booking-real-999');
    expect(nextState.latestConfirmedBooking?.id).toBe('booking-real-999');
  });

  test('submitBooking.rejected rolls back optimistic booking and preserves error state on 409 conflict', () => {
    const optimisticBooking: Booking = {
      id: 'optimistic-456',
      doctorId: 'doc-1',
      doctorName: 'Dr. V. Ramana Rao',
      specialty: 'Senior Consultant Physician',
      slotId: 'slot-taken-1',
      date: '2026-10-14',
      startsAt: '10:30 AM',
      endsAt: '11:00 AM',
      feeInr: 600,
      clinicName: 'Tapza Clinic',
      status: 'confirmed',
      createdAt: '2026-10-14T09:00:00.000Z',
    };

    const stateWithOptimistic = {
      ...initialState,
      bookings: [optimisticBooking],
      optimisticBooking,
      bookingActionStatus: 'submitting' as const,
    };

    const conflictError = {
      message: '409: Conflict — The selected slot has just been reserved by another patient.',
      isConflict: true,
    };

    const nextState = bookingsReducer(
      stateWithOptimistic,
      submitBooking.rejected(new Error(), 'req-id', {} as any, conflictError)
    );

    expect(nextState.bookingActionStatus).toBe('failed');
    // Critical: Optimistic booking must be rolled back!
    expect(nextState.bookings.length).toBe(0);
    expect(nextState.optimisticBooking).toBeNull();
    expect(nextState.error).toContain('409: Conflict');
  });

  test('cancelBooking marks appointment status as cancelled', () => {
    const booking: Booking = {
      id: 'booking-1',
      doctorId: 'doc-1',
      doctorName: 'Dr. V. Ramana Rao',
      specialty: 'Senior Consultant Physician',
      slotId: 'slot-1',
      date: '2026-10-14',
      startsAt: '09:30 AM',
      endsAt: '10:00 AM',
      feeInr: 600,
      clinicName: 'Tapza Clinic',
      status: 'confirmed',
      createdAt: '2026-10-14T09:00:00.000Z',
    };

    const stateWithBooking = {
      ...initialState,
      bookings: [booking],
    };

    const nextState = bookingsReducer(stateWithBooking, cancelBooking('booking-1'));
    expect(nextState.bookings[0].status).toBe('cancelled');
  });

  test('mockBackend.createBooking creates booking successfully without frozen object errors', async () => {
    const { mockBackend } = require('../api/mockBackend');
    const booking = await mockBackend.createBooking({
      doctorId: 'doc-1',
      slotId: 'slot-test-unique-' + Date.now(),
      date: '2026-10-15',
      startsAt: '11:00 AM',
      endsAt: '11:30 AM',
    });

    expect(booking).toBeDefined();
    expect(booking.id).toContain('booking-');
    expect(booking.status).toBe('confirmed');

    const allBookings = await mockBackend.getBookings();
    expect(allBookings.some((b: any) => b.id === booking.id)).toBe(true);
  });
});

