import { create } from 'zustand';

const useAuthStore = create((set) => ({
  modalVisible: false,
  openModal: () => set({ modalVisible: true }),
  closeModal: () => set({ modalVisible: false }),
}));

export default useAuthStore;
