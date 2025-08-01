import { useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
// import { useUserStore } from '../stores/userStore';
import useAuthStore from '../store/authStore';
import { handleError } from '../utility/error-handling';
//import { GoogleSignin } from '@react-native-google-signin/google-signin';

interface ApiResponse {
  data: any;
}

interface ErrorResponse {
  response: {
    status: number;
    data: {
      message: string;
    };
  };
}

interface NetStatus {
  isConnected: boolean;
}

interface UseRequestProps {
  response: any;
  isSuccess: boolean;
  isLoading: boolean;
  doRequest: (requestMethod: Promise<ApiResponse>) => Promise<boolean>;
}

export const useRequest = (): UseRequestProps => {
  const [response, setResponse] = useState<any>(undefined);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setLoading] = useState(false);

  const { openModal, closeModal, modalVisible } = useAuthStore();

  // const logout = useUserStore((state) => state.logout);

  const doRequest = async (requestMethod: Promise<ApiResponse>): Promise<any> => {
    setLoading(true);
    setIsSuccess(false);
    const netStatus: NetStatus = await NetInfo.fetch();

    if (!netStatus.isConnected) {
      setLoading(false);
    } else {
      try {
        const result: ApiResponse = await requestMethod;
        if (result.data) {
          setResponse(result.data);
          setIsSuccess(true);
          return true;
        }
      } catch (err) {
        if ((err as ErrorResponse).response?.status === 403) {
          //const isSignedIn = await GoogleSignin.isSignedIn();
          // if (isSignedIn) {
          //   //GoogleSignin.signOut();
          // }
          // await logout();
          openModal();
        } else if ((err as ErrorResponse)?.response?.data?.message !== 'Action not Allowed') {
          handleError(err);
          console.log('Error-----', err);
        }
        setIsSuccess(false);
        setResponse(undefined);
        setLoading(false);
        return false;
      } finally {
        setLoading(false);
      }
    }
  };

  return { response, isLoading, isSuccess, doRequest };
};
