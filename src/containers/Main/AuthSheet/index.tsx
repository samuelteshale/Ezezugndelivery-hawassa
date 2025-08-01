import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  Modal,
  Dimensions,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import Images from '../../../assets';
import PagerView from 'react-native-pager-view';
import LoginSheet from './LoginSheet';
import RegisterSheet from './RegisterSheet';
import ConfirmSheet from './ConfirmSheet';
import PasswordSheet from './PasswordSheet';
import { useUserStore } from '../../../store/userStore';
import useAuthStore from '../../../store/authStore';
import { useRequest } from '../../../hooks/useRequest';
// import { login$ } from '../../../api/login';
// import { Colors } from '../../../style';
import Colors from '../../../style/Colors';
import { preSignUpVerify$ } from '../../../api/Auth';
// import { signup$ } from '../../../api/signup';
import { presignup$ } from '../../../api/Auth';
import { login$ } from '../../../api/Auth/login';
// import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
// import { socialLogin$ } from '../../../api/socialLogin';
// import EmailSheet from './EmailSheet';
import EmailSheet from './EmailSheet';
import ForgotSheet from '../ForgotSheet';

const AuthSheet = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const { closeModal, modalVisible, openModal } = useAuthStore();
  const pager = useRef(null);
  const loginReq = useRequest();
  const socialLoginReq = useRequest();
  const socialPreLoginReq = useRequest();
  const requestVerification = useRequest();
  const requestSocialVerification = useRequest();
  const confirmSocialCodeReq = useRequest();
  const confirmCodeReq = useRequest();
  const signupReq = useRequest();

  const [loginInfo, setLoginInfo] = useState({
    username: '',
    password: '',
  });

  const [emailInfo, setemailInfo] = useState({
    username: '',
  });

  const [registrationInfo, setRegistrationInfo] = useState({
    fullName: '',
    email: '',
    password: '',
    phoneNumber: '',
    countryCode: 'ET',
    phoneCode: '251',
  });

  const [confirmInfo, setConfirmInfo] = useState({
    otp: '',
  });

  const [passwordInfo, setPasswordInfo] = useState({
    newPass: '',
    confirmPass: '',
  });

  const [token, setToken] = useState('');
  const [verificationToken, setverificationToken] = useState('');
  const [socialInfo, setSocialInfo] = useState<any>({});

  const { setUser } = useUserStore(({ setUser }) => ({ setUser }));


  const onLogin = () => {
    loginReq.doRequest(
      login$({
        username: loginInfo?.username,
        password: loginInfo?.password,
      }),
    );
  };

  useEffect(() => {
    let mounted = true;
    if (mounted && loginReq.isSuccess) {
      console.log('Login Response ', loginReq.response);
      setUser(loginReq.response);
      closeModal();
    }
    return () => {
      mounted = false;
    };
  }, [loginReq.isSuccess]);

  const onEmailSubmit = () => {
    // requestSocialVerification.doRequest(
    //   verifyRequest$(
    //     {
    //       username: emailInfo?.username,
    //     },
    //     'social',
    //   ),
    // );
  };

  useEffect(() => {
    let mounted = true;
    if (mounted && requestSocialVerification.isSuccess) {
      pager.current.setPage(2);
      setCurrentPage(2);
    }
    return () => {
      mounted = false;
    };
  }, [requestSocialVerification.isSuccess]);

  const onSocialConfirm = () => {
    // confirmSocialCodeReq.doRequest(
    //   verifyEmail$(
    //     {
    //       username: socialInfo?.user.email || emailInfo?.username,
    //       otpcode: confirmInfo.otp,
    //     },
    //     'social',
    //   ),
    // );
  };

  useEffect(() => {
    // let mounted = true;
    // if (mounted && confirmSocialCodeReq.isSuccess) {
    //   socialLoginReq.doRequest(
    //     socialLogin$({
    //       reference: 'google',
    //       email: emailInfo?.username || socialInfo?.user.email,
    //       user: {
    //         uid: socialInfo.user.id,
    //         displayName: socialInfo.user.givenName,
    //         email: emailInfo?.username || socialInfo?.user.email,
    //         photoURL: socialInfo.user.photo,
    //       },
    //     }),
    //   );
    // }
    // return () => {
    //   mounted = false;
    // };
  }, [confirmSocialCodeReq.isSuccess]);

  const onRequest = () => {
    requestVerification.doRequest(
      verifyRequest$(
        {
          username: registrationInfo?.email,
        },
        'direct',
      ),
    );
  };

  useEffect(() => {
    let mounted = true;
    if (mounted && requestVerification.isSuccess) {
      pager.current.setPage(2);
      setCurrentPage(2);
    }
    return () => {
      mounted = false;
    };
  }, [requestVerification.isSuccess]);

  const onConfirm = () => {
    confirmCodeReq.doRequest(
      preSignUpVerify$(
        {
          country_code: "251",
          phone_number: registrationInfo.phoneNumber,
          otp: confirmInfo.otp,
          verificationToken: verificationToken
        }
      ),
    );
  };

  useEffect(() => {
    let mounted = true;
    if (mounted && confirmCodeReq.isSuccess) {
      console.log('Code Confirm Response', confirmCodeReq.response);
      // pager.current.setPage(3);
      // setCurrentPage(3);
      // setToken(confirmCodeReq?.response.accesstoken);
    }
    return () => {
      mounted = false;
    };
  }, [confirmCodeReq.isSuccess]);

  const onRegister = () => {
    signupReq.doRequest(
      presignup$(
        {
          full_name: registrationInfo.fullName,
          user_email: registrationInfo.email,
          password: registrationInfo.password,
          phone_number: registrationInfo.phoneNumber,
          country_code: registrationInfo.phoneCode,
        },
      ),
    );
  };

  const handleGoogleLOgin = () => {

  }
  useEffect(() => {
    let mounted = true;
    if (mounted && signupReq.isSuccess) {
      pager.current.setPage(currentPage + 1);
      setCurrentPage(currentPage + 1);
      setverificationToken(signupReq.response?.verificationToken)
      console.log('Sign up Response', signupReq.response)
      // onLogin();
    }
    return () => {
      mounted = false;
    };
  }, [signupReq.isSuccess]);

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        closeModal();
      }}
    >
      <View style={style.container}>
        <StatusBar barStyle={'dark-content'} />
        <TouchableOpacity
          style={style.closeButton}
          onPress={() => {
            closeModal();
          }}
        >
          <Image source={Images.close} style={{ width: 17, height: 17 }} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <PagerView style={{ flex: 1 }} scrollEnabled={false} ref={pager} initialPage={0}>
            <LoginSheet
              key={0}
              onLogin={onLogin}
              onRegister={() => {
                pager.current.setPage(currentPage + 1);
                setCurrentPage(currentPage + 1);
              }}
              onForget={() => {
                pager.current.setPage(5);
                setCurrentPage(5);
              }}
              info={loginInfo}
              setInfo={setLoginInfo}
              loading={
                loginReq.isLoading || socialPreLoginReq.isLoading || confirmCodeReq.isLoading
              }
            // handleGoogleLogin={handleGoogleLogin}
            />
            <RegisterSheet
              key={1}
              onLogin={() => {
                pager.current.setPage(currentPage - 1);
                setCurrentPage(currentPage - 1);
              }}
              info={registrationInfo}
              setInfo={setRegistrationInfo}
              setverificationToken={setverificationToken}
              onContinue={onRegister}
              loading={signupReq.isLoading}
            />
            <ConfirmSheet
              key={2}
              onConfirm={() => {
                if (requestSocialVerification.isSuccess) {
                  onSocialConfirm();
                } else {
                  onConfirm();
                }
              }}
              info={confirmInfo}
              setInfo={setConfirmInfo}
              verificationToken={verificationToken}
              loading={
                confirmCodeReq.isLoading ||
                confirmSocialCodeReq.isLoading ||
                socialLoginReq.isLoading
              }
            />
            <PasswordSheet
              key={3}
              onRegister={onRegister}
              info={passwordInfo}
              setInfo={setPasswordInfo}
              loading={signupReq.isLoading}
            />
            <EmailSheet
              key={4}
              OnContiniue={onEmailSubmit}
              info={emailInfo}
              setInfo={setemailInfo}
              loading={requestSocialVerification.isLoading}
            />
            <ForgotSheet onComplete={closeModal} key={5} />
          </PagerView>
        </View>
      </View>
    </Modal>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
    backgroundColor: Colors.WHITE,
    borderRadius: 20,
    marginTop: Dimensions.get('screen').height / 7,
    borderColor: Colors.WHITE,
  },
  closeButton: {
    alignSelf: 'flex-end',
    elevation: 5,
    backgroundColor: Colors.WHITE,
    padding: 8,
    marginRight: 16,
    marginTop: 10,
    borderRadius: 100,
  },
  closeIcon: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
  },
  logo: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});
export default AuthSheet;
