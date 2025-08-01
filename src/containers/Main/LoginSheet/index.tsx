import React, { useState } from 'react';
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
import Font from '../../../../assets/Fonts/Typography';
import { Colors } from '../../../../style';
import Textfield from '../../../../components/Textfield';
import Button from '../../../../components/Button';
import Images from '../../../../assets';

interface LoginInfoProps {
  info: {
    username: string;
    password: string;
  };
  setInfo: (info: { username: string; password: string }) => void;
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

  const validationSchema = yup.object().shape({
    username: yup.string().email('Invalid email address').required('Email is required'),
    password: yup
      .string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
  });

  const handleLogin = async () => {
    try {
      await validationSchema.validate(info, { abortEarly: false });
      setErrors({});
      onLogin();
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
        <Textfield
          placeholder={'Your email address'}
          setValue={(text) => {
            setInfo({ ...info, username: text });
            setErrors({ ...errors, username: '' });
          }}
          value={info.username}
          title={'Email'}
          keyboardType={'email-address'}
          error={errors.username}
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
          error={errors.password}
        />
      </View>
      {/* <TouchableOpacity style={styles.forgotPassword} onPress={onForget}>
        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
      </TouchableOpacity> */}
      <Button onPress={handleLogin} title="Login" loading={loading} />
      {Platform.OS === 'android' && (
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
      )}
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
