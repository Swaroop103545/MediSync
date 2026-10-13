import { store } from '../store';
import {
  setDevModalVisible,
  setLatency,
  toggleFailure,
  toggleEmpty,
  setActiveConfigType,
  setLanguage,
  resetDevState,
} from '../store/devSlice';
import { fetchLayoutConfig } from '../store/configSlice';
import { mockBackend, ApiError } from '../api/mockBackend';

describe('DevControls & Resilience Suite', () => {
  beforeEach(async () => {
    store.dispatch(resetDevState());
    await mockBackend.resetAll();
  });

  test('setDevModalVisible toggles modal visibility', () => {
    expect(store.getState().dev.devModalVisible).toBe(false);

    store.dispatch(setDevModalVisible(true));
    expect(store.getState().dev.devModalVisible).toBe(true);

    store.dispatch(setDevModalVisible(false));
    expect(store.getState().dev.devModalVisible).toBe(false);
  });

  test('latency update propagates to Redux and mockBackend', () => {
    store.dispatch(setLatency(2500));
    expect(store.getState().dev.simulatedLatencyMs).toBe(2500);
    expect(mockBackend.getSettings().simulatedLatencyMs).toBe(2500);

    store.dispatch(setLatency(0));
    expect(store.getState().dev.simulatedLatencyMs).toBe(0);
    expect(mockBackend.getSettings().simulatedLatencyMs).toBe(0);
  });

  test('failure and empty toggles update mockBackend and Redux state', () => {
    store.dispatch(toggleFailure());
    expect(store.getState().dev.simulateFailure).toBe(true);
    expect(mockBackend.getSettings().simulateFailure).toBe(true);

    store.dispatch(toggleEmpty());
    expect(store.getState().dev.simulateEmpty).toBe(true);
    expect(mockBackend.getSettings().simulateEmpty).toBe(true);
  });

  test('switching remote config between normal and festival', async () => {
    store.dispatch(setActiveConfigType('festival'));
    expect(store.getState().dev.activeConfigType).toBe('festival');
    expect(mockBackend.getSettings().activeConfigType).toBe('festival');

    const config = await mockBackend.getConfig();
    expect(config.theme.festival).toBeDefined();

    store.dispatch(setActiveConfigType('normal'));
    expect(store.getState().dev.activeConfigType).toBe('normal');
    const normalConfig = await mockBackend.getConfig();
    expect(normalConfig.theme.festival).toBeUndefined();
  });

  test('500 simulated failure triggers cached config fallback in configSlice', async () => {
    store.dispatch(setLatency(0));
    // First, fetch good config to establish local cache
    await store.dispatch(fetchLayoutConfig());
    expect(store.getState().config.isFromCache).toBe(false);

    // Now turn on 500 failure
    store.dispatch(toggleFailure());
    expect(mockBackend.getSettings().simulateFailure).toBe(true);

    // Fetch again: mockBackend throws 500, configSlice falls back to cached config!
    await store.dispatch(fetchLayoutConfig());
    expect(store.getState().config.isFromCache).toBe(true);
    expect(store.getState().config.status).toBe('succeeded');
  });

  test('language preference updates in devSlice', () => {
    store.dispatch(setLanguage('te'));
    expect(store.getState().dev.language).toBe('te');

    store.dispatch(setLanguage('hi'));
    expect(store.getState().dev.language).toBe('hi');

    store.dispatch(setLanguage('en'));
    expect(store.getState().dev.language).toBe('en');
  });
});
