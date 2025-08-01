// Textfield.tsx

import React, { FC, useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Platform, Image } from 'react-native';
import Font from '../../assets/fonts/Typography';
import Colors from '../../style/Colors';
import Images from '../../assets';

interface TextfieldProps {
  title: string;
  placeholder: string;
  value: string;
  setValue: (text: string) => void;
  type?: string;
  error?: string;
  keyboardType?: any;
  secureTextEntry?: boolean;
  maxLength?: number;
}

const Textfield: FC<TextfieldProps> = ({
  title,
  placeholder,
  value,
  setValue,
  type,
  error,
  keyboardType,
  secureTextEntry = false,
  maxLength,
}) => {
  const [hidden, setHidden] = useState(true);
  console.log('value Title ==>', title);
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{title}</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholderTextColor="#9A9A9A"
          placeholder={placeholder}
          secureTextEntry={hidden ? secureTextEntry : false}
          keyboardType={keyboardType}
          value={value}
          maxLength={maxLength || 10}
          cursorColor={Colors.PRIMARY}
          onChangeText={(text) => {
            if (title === 'Phone Number') {
              if (/^\d*$/.test(text)) {
                setValue(text);
              }
            } else {
              setValue(text);
            }
          }}
        />
        {type === 'password' && (
          <TouchableOpacity onPress={() => setHidden(!hidden)} style={styles.iconContainer}>
            <Image
              source={hidden ? Images.passwordView : Images.passwordHide}
              style={{ width: 27, height: 27 }}
            />
            {/* <Entypo name={hidden ? 'eye' : 'eye-with-line'} size={24} color="#9A9A9A" /> */}
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  errorText: {
    color: 'red',
    fontFamily: Font.Medium,
  },
  label: {
    fontFamily: Font.Medium,
    fontSize: 16,
    color: '#7A7A7A',
  },
  inputContainer: {
    backgroundColor: '#f7f7f7',
    borderWidth: 1,
    borderColor: '#CBCBCB',
    padding: 6,
    paddingVertical: Platform.OS === 'ios' ? 15 : 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
    marginTop: 10,
  },
  input: {
    fontFamily: Font.Medium,
    fontSize: 16,
    color: Colors.BLACK,
    flex: 1,
  },
  iconContainer: {
    padding: 4,
  },
});

export default Textfield;
