import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView, ActivityIndicator } from 'react-native';
import Font from '../../../../assets/fonts/Typography';
import Colors from '../../../../style/Colors';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import Button from '../../../../components/Button';

interface LoginInfoProps {
  info: {
    otp: string;
  };
  setInfo: (info: { otp: string }) => void;
  onConfirm: () => void;
  loading?: boolean;
  verificationToken: string;
}

const ConfirmSheet: React.FC<LoginInfoProps> = ({ onConfirm, loading, info, setInfo, verificationToken }) => {
  const CELL_COUNT = 6;
  const [code, setValue] = useState('');
  const [error, setError] = useState(false);
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: code,
    setValue,
  });

  const ref = useBlurOnFulfill({ value: code, cellCount: CELL_COUNT });

  const validate = () => {
    if (info.otp.length < 6) {
      setError(true);
    } else {
      setError(false);
      onConfirm();
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollViewContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        <View style={styles.centeredContainer}>
          <Text style={styles.title}>Confirm Your Email/Phone Number</Text>
          <Text style={styles.subtitle}>We sent you a verification code to your email</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CodeField
              ref={ref}
              {...props}
              value={info.otp}
              onChangeText={(text) => {
                setError(false);
                setInfo({ ...info, otp: text });
              }}
              cellCount={CELL_COUNT}
              rootStyle={styles.codeField}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={({ index, symbol, isFocused }) => (
                <View key={`value-${index}`} style={styles.cell}>
                  <Text style={styles.cellTxt} onLayout={getCellOnLayoutHandler(index)}>
                    {symbol || (isFocused ? <Cursor /> : null)}
                  </Text>
                </View>
              )}
            />
            {loading && <ActivityIndicator size={'small'} color={Colors.PRIMARY} />}
          </View>
        </View>
        {error && <Text style={styles.errorText}>Code must be 6 Digits long</Text>}
      </View>
      <Button onPress={validate} title="Verify" loading={loading} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    flex: 1,
    marginHorizontal: 16,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  content: {
    flex: 1,
    alignItems: 'center',
  },
  centeredContainer: {
    alignItems: 'center',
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
  cell: {
    fontFamily: Font.Medium,
    width: Dimensions.get('screen').width / 9.5,
    height: Dimensions.get('screen').width / 9.5,
    justifyContent: 'center',
    borderRadius: 8,
    fontSize: 22,
    backgroundColor: '#F7F7F7',
    marginHorizontal: 8,
    textAlign: 'center',
  },
  cellTxt: {
    color: Colors.BLACK,
    fontSize: 22,
    textAlign: 'center',
    fontFamily: Font.Medium,
  },
  codeField: {
    marginVertical: 25,
  },
  errorText: {
    fontFamily: Font.Medium,
    fontSize: 16,
    color: Colors.RED,
  },
});

export default ConfirmSheet;
