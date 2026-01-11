import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface RegisteredUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  businessType: string;
  desiredDomain?: string;
  aiAgentInterest: string;
  registrationDate: Date;
}

interface RegistrationStore {
  registeredUser: RegisteredUser | null;
  isRegistered: boolean;
  setRegisteredUser: (user: RegisteredUser) => void;
  clearRegistration: () => void;
}

export const useRegistrationStore = create<RegistrationStore>()(
  persist(
    (set) => ({
      registeredUser: null,
      isRegistered: false,
      setRegisteredUser: (user: RegisteredUser) => {
        set({
          registeredUser: user,
          isRegistered: true,
        });
      },
      clearRegistration: () => {
        set({
          registeredUser: null,
          isRegistered: false,
        });
      },
    }),
    {
      name: 'registration-store',
      partialize: (state) => ({
        registeredUser: state.registeredUser,
        isRegistered: state.isRegistered,
      }),
    }
  )
);
