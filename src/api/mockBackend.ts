import AsyncStorage from '@react-native-async-storage/async-storage';
import { Booking, Doctor, LayoutConfig, Prescription, Slot } from './types';
import { NORMAL_LAYOUT_CONFIG } from './configs/normalConfig';
import { FESTIVAL_LAYOUT_CONFIG } from './configs/festivalConfig';
import { MOCK_DOCTORS, MOCK_PRESCRIPTIONS, generateSlotsForDoctorAndDate } from './mockData';

const CACHED_CONFIG_STORAGE_KEY = '@tapza_care:cached_layout_config';
const BOOKINGS_STORAGE_KEY = '@tapza_care:user_bookings';
const TAKEN_SLOTS_KEY = '@tapza_care:taken_slots_set';

export class ApiError extends Error {
  status: number;
  isConflict: boolean;

  constructor(message: string, status: number = 500) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.isConflict = status === 409;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

export interface MockBackendSettings {
  simulatedLatencyMs: number; // e.g. 250ms or 2500ms
  simulateFailure: boolean;   // if true, throw simulated 500 Network/Server error
  simulateEmpty: boolean;     // if true, return empty lists
  activeConfigType: 'normal' | 'festival';
}

class MockBackendService {
  private settings: MockBackendSettings = {
    simulatedLatencyMs: 300,
    simulateFailure: false,
    simulateEmpty: false,
    activeConfigType: 'normal',
  };

  private takenSlotIds: Set<string> = new Set();
  private userBookings: Booking[] = [];

  constructor() {
    this.initStorage();
  }

  private async initStorage() {
    try {
      const storedBookings = await AsyncStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (storedBookings) {
        this.userBookings = JSON.parse(storedBookings);
      }
      const storedTaken = await AsyncStorage.getItem(TAKEN_SLOTS_KEY);
      if (storedTaken) {
        const arr = JSON.parse(storedTaken);
        this.takenSlotIds = new Set(arr);
      }
    } catch {
      // ignore init fallback
    }
  }

  public getSettings(): MockBackendSettings {
    return { ...this.settings };
  }

  public setSettings(patch: Partial<MockBackendSettings>) {
    this.settings = { ...this.settings, ...patch };
  }

  private async sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private async checkFailure() {
    if (this.settings.simulatedLatencyMs > 0) {
      await this.sleep(this.settings.simulatedLatencyMs);
    }
    if (this.settings.simulateFailure) {
      throw new ApiError(
        '500: Tapza Clinic Gateway simulated network failure. Check connection or retry.',
        500
      );
    }
  }

  /**
   * GET /config -> LayoutConfig
   * Resilient: caches last good config to AsyncStorage.
   * If failure is simulated or offline, can fallback to cached config!
   */
  public async getConfig(): Promise<LayoutConfig> {
    await this.checkFailure();

    const config =
      this.settings.activeConfigType === 'festival'
        ? FESTIVAL_LAYOUT_CONFIG
        : NORMAL_LAYOUT_CONFIG;

    // Return a clone so caller/Redux freezing cannot mutate or freeze internal objects
    const clonedConfig: LayoutConfig = JSON.parse(JSON.stringify(config));

    // Persist as last good config
    try {
      await AsyncStorage.setItem(CACHED_CONFIG_STORAGE_KEY, JSON.stringify(clonedConfig));
    } catch {
      // ignore storage error
    }

    return clonedConfig;
  }

  /**
   * Fallback method to get cached config if network fails
   */
  public async getCachedConfig(): Promise<LayoutConfig | null> {
    try {
      const stored = await AsyncStorage.getItem(CACHED_CONFIG_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // ignore
    }
    return JSON.parse(JSON.stringify(NORMAL_LAYOUT_CONFIG));
  }

  /**
   * GET /doctors -> Doctor[]
   */
  public async getDoctors(): Promise<Doctor[]> {
    await this.checkFailure();
    if (this.settings.simulateEmpty) {
      return [];
    }
    return MOCK_DOCTORS.map((d) => ({ ...d }));
  }

  /**
   * GET /slots?doctorId=&date=YYYY-MM-DD -> Slot[]
   */
  public async getSlots(doctorId: string, dateStr: string): Promise<Slot[]> {
    await this.checkFailure();
    if (this.settings.simulateEmpty) {
      return [];
    }

    const baseSlots = generateSlotsForDoctorAndDate(doctorId, dateStr);
    // Mark slots that are already booked
    return baseSlots.map((slot) => {
      const isTaken = this.takenSlotIds.has(slot.id);
      return {
        ...slot,
        available: isTaken ? false : slot.available,
      };
    });
  }

  /**
   * POST /bookings { doctorId, slotId } -> Booking (201) · 409 if slot taken
   */
  public async createBooking(params: {
    doctorId: string;
    slotId: string;
    date: string;
    startsAt: string;
    endsAt: string;
  }): Promise<Booking> {
    await this.checkFailure();

    const { doctorId, slotId, date, startsAt, endsAt } = params;

    // Check if slot is already taken
    if (this.takenSlotIds.has(slotId)) {
      throw new ApiError(
        '409: Conflict — The selected slot has just been reserved by another patient. Please choose another slot.',
        409
      );
    }

    const doctor = MOCK_DOCTORS.find((d) => d.id === doctorId) || MOCK_DOCTORS[0];

    const newBooking: Booking = {
      id: `booking-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      slotId,
      date,
      startsAt,
      endsAt,
      feeInr: doctor.feeInr,
      clinicName: doctor.clinic || 'Tapza Clinic — Road No. 36, Jubilee Hills, Hyderabad',
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    // Mark slot as taken in persistent set
    this.takenSlotIds.add(slotId);

    // Create a new array rather than mutating in-place (safe against Immer frozen arrays)
    this.userBookings = [newBooking, ...this.userBookings];

    // Persist
    try {
      await AsyncStorage.setItem(TAKEN_SLOTS_KEY, JSON.stringify(Array.from(this.takenSlotIds)));
      await AsyncStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(this.userBookings));
    } catch {
      // ignore
    }

    return { ...newBooking };
  }

  /**
   * GET /bookings -> Booking[]
   */
  public async getBookings(): Promise<Booking[]> {
    await this.checkFailure();
    if (this.settings.simulateEmpty) {
      return [];
    }
    return this.userBookings.map((b) => ({ ...b }));
  }

  /**
   * GET /prescriptions -> Prescription[]
   */
  public async getPrescriptions(): Promise<Prescription[]> {
    await this.checkFailure();
    if (this.settings.simulateEmpty) {
      return [];
    }
    return MOCK_PRESCRIPTIONS.map((p) => ({
      ...p,
      medicines: p.medicines.map((m) => ({ ...m })),
    }));
  }

  /**
   * Reset taken slots for testing
   */
  public async resetTakenSlots() {
    this.takenSlotIds.clear();
    await AsyncStorage.removeItem(TAKEN_SLOTS_KEY);
  }

  /**
   * Reset all user bookings
   */
  public async resetBookings() {
    this.userBookings = [];
    await AsyncStorage.removeItem(BOOKINGS_STORAGE_KEY);
  }

  /**
   * Clear cached layout config
   */
  public async clearCachedConfig() {
    await AsyncStorage.removeItem(CACHED_CONFIG_STORAGE_KEY);
  }

  /**
   * Reset all mock data and settings
   */
  public async resetAll() {
    this.takenSlotIds.clear();
    this.userBookings = [];
    this.settings = {
      simulatedLatencyMs: 300,
      simulateFailure: false,
      simulateEmpty: false,
      activeConfigType: 'normal',
    };
    await AsyncStorage.multiRemove([
      TAKEN_SLOTS_KEY,
      BOOKINGS_STORAGE_KEY,
      CACHED_CONFIG_STORAGE_KEY,
    ]);
  }
}

export const mockBackend = new MockBackendService();
