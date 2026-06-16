// Account switcher (proxy / family access). Tracks whose record is being viewed.
import { create } from "zustand";
import { patient, familyMembers } from "@/lib/dummy-data";

export interface ViewingAccount {
  id: string;
  name: string;
  avatarUrl: string;
  isSelf: boolean;
}

const self: ViewingAccount = {
  id: patient.id,
  name: `${patient.firstName} ${patient.lastName}`,
  avatarUrl: patient.avatarUrl,
  isSelf: true,
};

export const accountOptions: ViewingAccount[] = [
  self,
  ...familyMembers.map((m) => ({
    id: m.id,
    name: m.name,
    avatarUrl: m.avatarUrl,
    isSelf: false,
  })),
];

interface AccountState {
  viewing: ViewingAccount;
  setViewing: (account: ViewingAccount) => void;
  reset: () => void;
}

export const useAccountStore = create<AccountState>((set) => ({
  viewing: self,
  setViewing: (account) => set({ viewing: account }),
  reset: () => set({ viewing: self }),
}));
