import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import * as yup from 'yup';
import Font from '../../../../assets/fonts/Typography';
import Colors from '../../../../style/Colors';
import Textfield from '../../../../components/Textfield';
import Button from '../../../../components/Button';

interface LoginInfoProps {
  info: {
    username: string;
  };
  setInfo: (info: { username: string }) => void;
  OnContiniue: () => void;
  loading?: boolean;
}

const EmailSheet: React.FC<LoginInfoProps> = ({ info, setInfo, OnContiniue, loading }) => {
  const [errors, setErrors] = useState({
    username: '',
  });

  const validationSchema = yup.object().shape({
    username: yup.string().email('Invalid email address').required('Email is required'),
  });

  const handleSubmit = async () => {
    try {
      await validationSchema.validate(info, { abortEarly: false });
      setErrors({});
      OnContiniue();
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
      contentContainerStyle={{ flex: 1, paddingBottom: 20 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Verify Your Email</Text>
      <Text style={styles.subtitle}>Enter your Email Address</Text>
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
      <Button onPress={handleSubmit} title="Continue" loading={loading} />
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
});

export default EmailSheet;
