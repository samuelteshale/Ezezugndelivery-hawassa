import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  Image,
  Platform,
  ImageSourcePropType,
} from 'react-native';
import Font from '../../assets/fonts/Typography';
import Colors from '../../style/Colors';
import Images from '../../assets';

interface CustomAlertProps {
  title: string;
  description: string;
  alertType?: 'success' | 'error';
}

function CustomAlert({ title, description, alertType = 'success' }: CustomAlertProps) {
  const alertIconSource: ImageSourcePropType =
    alertType === 'success' ? Images?.successIcon : Images?.warning;

  return (
    <SafeAreaView
      style={[
        alertType === 'success'
          ? { backgroundColor: Colors.SUCCESS }
          : { backgroundColor: Colors.RED },
      ]}
    >
      <View style={styles.container}>
        <Image source={alertIconSource} style={styles.alertIcon} />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default CustomAlert;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    ...Platform.select({
      android: {
        paddingTop: 40,
      },
      ios: {
        paddingTop: 5,
      },
    }),
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    color: Colors.WHITE,
    fontFamily: Font.Bold,
  },
  description: {
    fontSize: 12,
    color: Colors.WHITE,
    fontFamily: Font.Regular,
  },
  textContainer: {
    marginLeft: 10,
    paddingEnd: 30,
  },
  alertIcon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
});
