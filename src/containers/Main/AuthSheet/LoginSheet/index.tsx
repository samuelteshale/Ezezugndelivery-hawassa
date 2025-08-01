import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Platform,
} from 'react-native';
import * as yup from 'yup';
import Font from '../../../../assets/fonts/Typography';
import Colors from '../../../../style/Colors';
import Textfield from '../../../../components/Textfield';
import PhoneInput from '../../../../components/PhoneInput';
import Button from '../../../../components/Button';
import Images from '../../../../assets';

import { useRequest } from '../../../../hooks/useRequest';
import { useUserStore } from '../../../../store/userStore';
import useAuthStore from '../../../../store/authStore';
import { login$ } from '../../../../api/Auth/login';

interface LoginInfoProps {
  info: {
    username: string;
    password: string;
    countryCode: string;
    phoneCode: string;
  };
  setInfo: (info: { username: string; password: string;  countryCode: string;
    phoneCode: string; }) => void;
  onLogin: () => void;
  onForget: () => void;
  onRegister: () => void;
  handleGoogleLogin: () => void;
  loading?: boolean;
}

const LoginSheet: React.FC<LoginInfoProps> = ({
  info,
  setInfo,
  onLogin,
  onForget,
  onRegister,
  loading,
  handleGoogleLogin,
}) => {
  const [errors, setErrors] = useState({
    username: '',
    password: '',
  });

  const loginReq = useRequest();
  const { setUser, user } = useUserStore();
  const { openModal, closeModal, modalVisible } = useAuthStore();

  const validationSchema = yup.object().shape({
    username: yup.string().required('Phone Number is required'),
    password: yup
      .string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
  });

  const handleSignIn = async () => {
    const data = {
      phone: info.username,
      password: info.password,
    };
    loginReq.doRequest(login$(data));
  };

  useEffect(() => {
    let subscribe = true;
    if (subscribe && loginReq.isSuccess) {
      console.log('Login Response ==>', loginReq.response);
      setUser(loginReq.response);
      closeModal();
    }
    return () => {};
  }, [loginReq.isSuccess]);

  const handleLogin = async () => {
    try {
      await validationSchema.validate(info, { abortEarly: false });
      setErrors({});
      handleSignIn();
    } catch (validationErrors) {
      const formattedErrors = validationErrors.inner.reduce((acc, error) => {
        acc[error.path] = error.message;
        return acc;
      }, {});
      setErrors(formattedErrors);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>Your phone number</Text>
      <View style={styles.textfieldContainer}>
      <PhoneInput
          placeholder="90000000"
          title="Phone Number"
          value={info.username}
          setValue={(text) => {
            setInfo({ ...info, username: text.replace(/\s+/g, '') });
            setErrors({});
          }}
          code={info.countryCode}
          setCode={(countryCode, phoneCode) => {
            setInfo({ ...info, countryCode, phoneCode });
          }}
          setPhoneCode={(text) => setInfo({ ...info, phoneCode: text })}
          error={errors.username}
          keyboardType="number-pad"
          maxLength={10}
        />
        <Textfield
          placeholder={'Your password'}
          setValue={(text) => {
            setInfo({ ...info, password: text });
            setErrors({ ...errors, password: '' });
          }}
          value={info.password}
          title={'Password'}
          type="password"
          secureTextEntry={true}
          error={errors.password}
          maxLength={30}
        />
      </View>
      {/* <TouchableOpacity style={styles.forgotPassword} onPress={onForget}>
        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
      </TouchableOpacity> */}
      <View style={{ height: 30 }} />
      <Button onPress={handleLogin} title="Login" loading={loginReq.isLoading} />
      {/* {Platform.OS === 'android' && (
        <TouchableOpacity
          style={{
            borderColor: '#cacaca',
            borderRadius: 8,
            borderWidth: 1,
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 10,
            paddingHorizontal: 16,
            marginVertical: 30,
            justifyContent: 'center',
            flex: 1,
          }}
          onPress={handleGoogleLogin}
        >
          <Image source={Images.google} style={{ width: 25, height: 25, marginRight: 20 }} />
          <Text
            style={{
              fontFamily: Font.Medium,
              fontSize: 16,
              color: Colors.BLACK,
            }}
          >
            Sign-In with Google
          </Text>
        </TouchableOpacity>
      )} */}
      <View style={styles.registerContainer}>
        <Text style={styles.notRegisteredText}>Not Registered Yet?</Text>
        <TouchableOpacity onPress={onRegister}>
          <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    marginHorizontal: 16,
    flex: 1,
    paddingBottom: 100,
  },
  title: {
    fontFamily: Font.Bold,
    fontSize: 30,
    color: Colors.BLACK,
  },
  subtitle: {
    fontFamily: Font.Medium,
    fontSize: 16,
    color: '#7A7A7A',
  },
  textfieldContainer: {
    marginTop: 30,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 25,
  },
  forgotPasswordText: {
    fontFamily: Font.Medium,
    fontSize: 18,
    color: Colors.PRIMARY,
  },
  registerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 100,
    marginTop: Platform.OS === 'ios' ? 30 : 0,
    marginTop: 100,
  },
  notRegisteredText: {
    color: '#7a7a7a',
    fontSize: 16,
    fontFamily: Font.Medium,
  },
  registerText: {
    color: Colors.PRIMARY,
    fontSize: 18,
    fontFamily: Font.Bold,
    marginLeft: 5,
  },
});

export default LoginSheet;
