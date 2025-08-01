import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import Font from '../../../../assets/fonts/Typography';
import Colors from '../../../../style/Colors';
import Textfield from '../../../../components/Textfield';
import Button from '../../../../components/Button';
import * as yup from 'yup';
import PhoneInput from '../../../../components/PhoneInput';
import useAuthStore from '../../../../store/authStore';
import { signup$ } from '../../../../api/Auth/presignup';
import { useRequest } from '../../../../hooks/useRequest';
import { useUserStore } from '../../../../store/userStore';

interface LoginInfoProps {
  info: {
    fullName: string;
    email: string;
    password: string;
    phoneNumber: string;
    countryCode: string;
    phoneCode: string;
  };
  setInfo: (info: {
    fullName: string;
    email: string;
    password: string;
    phoneNumber: string;
    countryCode: string;
    phoneCode: string;
  }) => void;
  setverificationToken: string;
  onLogin: () => void;
  onContinue: () => void;
  loading?: boolean;
}

const RegisterSheet: React.FC<LoginInfoProps> = ({
  onLogin,
  onContinue,
  loading,
  info,
  setverificationToken,
  setInfo,
}) => {
  const [errors, setErrors] = useState({
    fullName: '',
    //email: '',
    password: '',
    phoneNumber: '',
  });

  const signUpReq = useRequest();
  const { setUser, user } = useUserStore();
  const { openModal, closeModal, modalVisible } = useAuthStore();

  const validationSchema = yup.object().shape({
    fullName: yup.string().required('Full Name is required'),
    //email: yup.string().email('Invalid email address').required('Email is required'),
    password: yup.string().required('Password is required'),
    phoneNumber: yup.string().required('Phone Number is required'),
  });

  const handleSignUp = async () => {
    try {
      const data = {
        name: info.fullName,
        phone: info.phoneNumber,
        password: info.password,
      };
      console.log('Register Data ==> ', data);

      signUpReq.doRequest(signup$(data));
      // console.log('response', signUpReq.response);
    } catch (error) {
      console.log('error', error);
    }
  };

  useEffect(() => {
    let subscribe = true;
    if (subscribe && signUpReq.response) {
      console.log(' Signup response', signUpReq.response);
      if (signUpReq.response) {
        setUser(signUpReq.response);
        closeModal();
      }
    }
    return () => {
      subscribe = false;
    };
  }, [signUpReq.response]);

  const handleRegister = async () => {
    try {
      await validationSchema.validate(info, { abortEarly: false });
      setErrors({});
      //onContinue();
      handleSignUp();
    } catch (validationErrors) {
      const formattedErrors = validationErrors.inner.reduce((acc, error) => {
        acc[error.path] = error.message;
        return acc;
      }, {});
      setErrors(formattedErrors);
    }
  };
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: Platform.OS === 'ios' ? 400 : 0 }}
    >
      <Text style={styles.title}>Register</Text>
      <Text style={styles.subtitle}>Create your account</Text>
      <View style={styles.textfieldContainer}>
        <Textfield
          placeholder={'Your full name'}
          setValue={(text) => {
            setInfo({ ...info, fullName: text });
            setErrors({});
          }}
          value={info.fullName}
          title={'Full Name'}
          error={errors.fullName}
          maxLength={30}
        />
        <PhoneInput
          placeholder="90000000"
          title="Phone Number"
          value={info.phoneNumber}
          setValue={(text) => {
            setInfo({ ...info, phoneNumber: text.replace(/\s+/g, '') });
            setErrors({});
          }}
          code={info.countryCode}
          setCode={(countryCode, phoneCode) => {
            setInfo({ ...info, countryCode, phoneCode });
          }}
          setPhoneCode={(text) => setInfo({ ...info, phoneCode: text })}
          error={errors.phoneNumber}
          keyboardType="number-pad"
          maxLength={10}
        />
        {/* <Textfield
          placeholder={'Your email address'}
          setValue={(text) => {
            setInfo({ ...info, email: text });
            setErrors({});
          }}
          value={info.email}
          title={'Email'}
          error={errors.email}
        /> */}
        <Textfield
          placeholder={'Enter Password'}
          setValue={(text) => {
            setInfo({ ...info, password: text });
            setErrors({});
          }}
          value={info.password}
          secureTextEntry={true}
          title={'Password'}
          error={errors.password}
          type="password"
          maxLength={30}
        />
      </View>

      <Button onPress={handleRegister} title="Next" loading={loading || signUpReq.isLoading} />

      <View style={styles.registerContainer}>
        <Text style={styles.notRegisteredText}>Already have an account?</Text>
        <TouchableOpacity onPress={onLogin}>
          <Text style={styles.registerText}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    marginHorizontal: 16,
    backgroundColor: Colors.WHITE,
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
    marginTop: 30,
    marginBottom: 100,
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

export default RegisterSheet;
