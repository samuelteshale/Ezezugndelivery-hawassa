import React from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar } from 'react-native';
import Images from '../../../assets';
import LottieView from 'lottie-react-native';
import Font from '../../../assets/fonts/Typography';
import Colors from '../../../style/Colors';
import Button from '../../../components/Button';

interface SuccessProps {
  onComplete: () => void;
}

const Success: React.FC<SuccessProps> = ({ route, navigation }) => {
  // const { item, type } = route?.params;
  const { successResponse } = route?.params;
  const item = '';
  const type = '';
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <StatusBar barStyle={'dark-content'} />
      <LottieView style={styles.lottie} source={Images.success} autoPlay loop />

      <Text style={styles.successText}>You have successfully ordered your item.</Text>

      <View style={styles.orderNumberContainer}>
        {type !== 'membership' && <Text style={styles.orderNumberLabel}>Order Number:</Text>}
        <Text style={styles.orderNumber}>{successResponse?.orderId}</Text>
      </View>
      <Button
        title="Back to home"
        onPress={() => {
          navigation.navigate('MyTabs');
        }}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 20,
    backgroundColor: Colors.WHITE,
  },
  contentContainer: {
    flexGrow: 1,
    paddingTop: 50,
  },
  lottie: {
    height: 200,
    width: 200,
    alignSelf: 'center',
  },
  successText: {
    fontSize: 24,
    fontFamily: Font.Bold,
    color: Colors.BLACK,
    textAlign: 'center',
    marginTop: 35,
  },
  orderNumberContainer: {
    flex: 1,
    marginTop: 35,
  },
  orderNumberLabel: {
    fontSize: 24,
    fontFamily: Font.Regular,
    color: '#929292',
    textAlign: 'center',
  },
  orderNumber: {
    fontSize: 24,
    fontFamily: Font.Bold,
    color: Colors.BLACK,
    textAlign: 'center',
    marginTop: 20,
  },
});

export default Success;
