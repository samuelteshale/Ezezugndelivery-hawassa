import { create } from 'zustand';
import { AUTH_URI } from '../api/constants';
import { removeData, storeData } from './storage';
import { handleError } from '../utility/error-handling';

export const useUserStore = create((set) => ({
  login: async ({ username, password }) => {
    try {
      const res = await AUTH_URI.post(
        '/login',
        {
          username,
          password,
        },
        {
          headers: {
            stldtov: '',
            request_app: 'member',
          },
        },
      );

      const data = res?.data;
      await storeData('user', JSON.stringify(data));
      set({ user: data });
    } catch (err) {
      handleError(err);
    } finally {
      set({ fetching: false });
    }
  },
  logout: async () => {
    set({ user: undefined });
    set({ fetching: false });
    await removeData('user');
  },
  deleteAccount: async () => {
    try {
      const res = await AUTH_URI.delete('/delete');
      console.log('Account deleted:', res.data);
      set({ user: undefined });
      await removeData('user');
    } catch (err) {
      handleError(err);
    }
  },
  setUser: async (user) => {
    set({ user }); // ?
    await storeData('user', JSON.stringify(user));
  },
  setError: (err) => set({ err }),
  setLoading: (loading) => set({ loading }),
  setFetching: (fetching) => set({ fetching }),
  user: undefined,
  loading: undefined, // bootstraping + fetch user from secure storage
  fetching: false,
  err: false,
}));
