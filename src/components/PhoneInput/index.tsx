import React, { FC, useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Platform, KeyboardTypeOptions } from 'react-native';
import Font from '../../assets/fonts/Typography';
import Colors from '../../style/Colors';
import CountryPicker from 'react-native-country-picker-modal';

interface PhoneInputProps {
  title: string;
  placeholder: string;
  value: any;
  setValue: (text: any) => void;
  setCode: (text: any, text2: any) => void;
  setPhoneCode: (text: any) => void;
  code: any;
  error?: string;
  keyboardType?: KeyboardTypeOptions;
}

const PhoneInput: FC<PhoneInputProps> = ({
  title,
  placeholder,
  value,
  setValue,
  code,
  setCode,
  error,
  keyboardType,
  maxLength,
}) => {
  // Default country: Ethiopia (ET), Default calling code: +251
  const [selectedCountry, setSelectedCountry] = useState('ET');
  const [phoneCode, setPhoneCode] = useState('251');

  useEffect(() => {
    setCode('ET', '251'); // Set Ethiopia as the default country
  }, []);

  const handleInputChange = (text: string) => {
    const trimmedText = text.replace(/[^0-9]/g, '');
    setValue(trimmedText);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{title}</Text>
      <View style={styles.inputContainer}>
        <CountryPicker
          countryCode={selectedCountry}
          withFilter
          withCallingCode
          withCallingCodeButton
          withAlphaFilter
          withEmoji
          onSelect={(text) => {
            try {
              setSelectedCountry(text.cca2);
              setPhoneCode(text.callingCode[0]);
              setCode(text.cca2, text.callingCode[0]);
            } catch (error) {}
          }}
        />
        {/* <Text style={styles.phoneCode}>+{phoneCode}</Text> */}
        <TextInput
          style={styles.input}
          placeholderTextColor="#9A9A9A"
          placeholder={placeholder}
          value={value}
          keyboardType={keyboardType || 'default'}
          onChangeText={handleInputChange}
          maxLength={maxLength || 12}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontFamily: Font.Medium,
    fontSize: 16,
    color: '#7A7A7A',
  },
  errorText: {
    color: 'red',
    fontFamily: Font.Medium,
  },
  inputContainer: {
    backgroundColor: '#f7f7f7',
    borderWidth: 1,
    borderColor: '#CBCBCB',
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 10,
  },
  phoneCode: {
    fontSize: 16,
    fontFamily: Font.Medium,
    marginLeft: 8,
    color: Colors.BLACK,
  },
  input: {
    fontFamily: Font.Medium,
    fontSize: 16,
    color: Colors.BLACK,
    flex: 1,
    marginLeft: 8,
    top: Platform.OS === 'android' ? 2 : 0.5,
  },
});

export default PhoneInput;
