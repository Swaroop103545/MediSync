import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import configReducer from './configSlice';
import doctorsReducer from './doctorsSlice';
import bookingsReducer from './bookingsSlice';
import prescriptionsReducer from './prescriptionsSlice';
import devReducer from './devSlice';

export const store = configureStore({
  reducer: {
    config: configReducer,
    doctors: doctorsReducer,
    bookings: bookingsReducer,
    prescriptions: prescriptionsReducer,
    dev: devReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
