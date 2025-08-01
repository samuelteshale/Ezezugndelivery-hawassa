import React from 'react';
import { Text, TouchableOpacity, Image, StyleSheet, View } from 'react-native';
import Colors from '../../style/Colors';
import Font from '../../assets/fonts/Typography';
import Images from '../../assets';

const SubCatagoryItem = ({ color, image, name, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: color }]}
      onPress={() => {
        onPress();
      }}
    >
      <Image source={Images.restaurant2} style={styles.image} />
      <View style={{ marginLeft: 10 }}>
        <Text style={styles.text}>{'Casa Oliva'}</Text>
        <Text style={styles.subTitle}>
          Osteria del Sole – A warm, inviting Italian restaurant with sun-kissed dishes. L'Arte di{' '}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    marginBottom: 10,
    width: '100%',
    height: 110,
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-between',
    marginRight: 10,
    padding: 7,
  },
  text: {
    color: Colors.BLACK,
    fontSize: 20,
    fontFamily: Font.Bold,
  },
  subTitle: {
    color: Colors.BLACK,
    fontSize: 14,
    opacity: 0.6,
    fontFamily: Font.Regular,
    marginTop: 10,
  },
  image: {
    alignSelf: 'flex-end',
    width: 50,
    height: 90,
    resizeMode: 'contain',
  },
});

export default SubCatagoryItem;
