import { create } from "zustand";

export const useBookingStore = create((set) => ({
  step: 0,
  booking: {},
  setStep: (step) => set({ step }),
  setBooking: (booking) => set({ booking }),
}));
