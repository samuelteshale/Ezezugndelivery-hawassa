import EncryptedStorage from 'react-native-encrypted-storage';

export const removeData = async (key: string): Promise<void> => {
  try {
    await EncryptedStorage.removeItem(key);
  } catch (error) {
    // Handle error if needed
  }
};

export const storeData = async (key: string, value: string): Promise<void> => {
  try {
    await EncryptedStorage.setItem(key, value);
  } catch (error) {
    // Handle error if needed
  }
};

export const getData = async (key: string): Promise<string | false> => {
  try {
    let session: string | null;
    session = await EncryptedStorage.getItem(key);
    if (session) {
      return session;
    }
    return false;
  } catch (error) {
    return false;
  }
};
