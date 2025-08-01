import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import * as yup from 'yup';
import Font from '../../../../assets/fonts/Typography';
import Colors from '../../../../style/Colors';
import Textfield from '../../../../components/Textfield';
import Button from '../../../../components/Button';

interface EmailInfoProps {
  info: {
    username: string;
  };
  setInfo: (info: { username: string }) => void;
  onForget: () => void;
  loading?: boolean;
}

const EmailSheet: React.FC<EmailInfoProps> = ({ info, setInfo, onForget, loading }) => {
  const [errors, setErrors] = useState({
    username: '',
  });

  const validationSchema = yup.object().shape({
    username: yup.string().email('Invalid email address').required('Email is required'),
  });

  const handleForget = async () => {
    try {
      await validationSchema.validate(info, { abortEarly: false });
      setErrors({});
      onForget();
    } catch (validationErrors) {
      const formattedErrors = validationErrors.inner.reduce((acc: any, error: any) => {
        acc[error.path] = error.message;
        return acc;
      }, {});
      setErrors(formattedErrors);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ flex: 1 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Forgot Password</Text>
      <Text style={styles.subtitle}>Enter your Email </Text>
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
      </View>
      <Button onPress={handleForget} title="Continue" loading={loading} />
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
    marginVertical: 30,
    flex: 0.95,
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

export default EmailSheet;
