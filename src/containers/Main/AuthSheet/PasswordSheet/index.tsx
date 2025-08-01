import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Platform } from 'react-native';
import Font from '../../../../assets/fonts/Typography';
import Colors from '../../../../style/Colors';
import Textfield from '../../../../components/Textfield';
import Button from '../../../../components/Button';
import * as yup from 'yup';

interface RegisterInfoProps {
  info: {
    newPass: string;
    confirmPass: string;
  };
  setInfo: (info: { newPass: string; confirmPass: string }) => void;
  onRegister: () => void;
  loading?: boolean;
}

const PasswordSheet: React.FC<RegisterInfoProps> = ({ onRegister, loading, info, setInfo }) => {
  const [errors, setErrors] = useState({
    newPass: '',
    confirmPass: '',
  });

  const validationSchema = yup.object().shape({
    newPass: yup.string().required('Password is Required'),
    confirmPass: yup.string().oneOf([yup.ref('newPass'), null], 'Passwords must match'),
  });

  const handleRegister = async () => {
    try {
      await validationSchema.validate(info, { abortEarly: false });
      setErrors({});
      onRegister();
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
      contentContainerStyle={{ paddingBottom: Platform.OS === 'ios' ? 400 : 20 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Create a password</Text>
      <Text style={styles.subtitle}>Create Your Password</Text>
      <View style={styles.textfieldContainer}>
        <Textfield
          placeholder={'New password'}
          setValue={(text) => {
            setInfo({ ...info, newPass: text });
            setErrors({});
          }}
          value={info.newPass}
          title={'Password'}
          error={errors.newPass}
        />
        <Text style={{ color: '#aaa', fontFamily: Font.Medium }}>
          Password should contain 8 Characters, incuding 1 uppercase letter,1 lowercase,1 number and
          1 special character.
        </Text>
        <Textfield
          placeholder={'Confirm Password'}
          setValue={(text) => {
            setInfo({ ...info, confirmPass: text });
            setErrors({});
          }}
          value={info.confirmPass}
          title={'Confirm Password'}
          error={errors.confirmPass}
        />
      </View>
      <Button onPress={handleRegister} title="Next" loading={loading} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    marginHorizontal: 16,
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
    flex: 1,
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

export default PasswordSheet;
