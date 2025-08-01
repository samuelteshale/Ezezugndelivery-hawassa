import EncryptedStorage from 'react-native-encrypted-storage';

interface StoredData { }

export const storeData = async (key: string, value: any): Promise<void> => {
    try {
        const jsonValue = JSON.stringify(value);
        await EncryptedStorage.setItem(key, jsonValue);
    } catch (e) {

    }
};

export const getData = async (key: string): Promise<StoredData | false> => {
    try {
        const data = await EncryptedStorage.getItem(key);
        if (data !== undefined) {
            return JSON.parse(data);
        }
        return false;
    } catch (e) {
        return false;
    }
};

export const removeData = async (key: string): Promise<void> => {
    try {
        await EncryptedStorage.removeItem(key);
    } catch (e) { }
};
