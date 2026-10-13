import { Doctor, Prescription, ServiceItem } from '../api/types';

export type RootStackParamList = {
  MainTabs: undefined;
  PrescriptionDetail: { prescription: Prescription };
  DoctorDetail: { doctor: Doctor };
};

export type MainTabParamList = {
  home: undefined;
  bookings: undefined;
  prescriptions: undefined;
  profile: undefined;
};
