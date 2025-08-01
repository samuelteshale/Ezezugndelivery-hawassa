import React from 'react';
import { Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import Colors from '../../style/Colors';
import Font from '../../assets/fonts/Typography';

const CatagoryItem = ({ color, image, name, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: color }]}
      onPress={() => {
        onPress();
      }}
    >
      <Text style={styles.text}>{name}</Text>
      <Image source={image} style={styles.image} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    marginBottom: 10,
    flex: 1,
    height: 140,
    marginRight: 10,
    padding: 7,
  },
  text: {
    color: Colors.WHITE,
    fontSize: 20,
    fontFamily: Font.Regular,
  },
  image: {
    alignSelf: 'flex-end',
    width: 90,
    height: 100,
    resizeMode: 'contain',
  },
});

export default CatagoryItem;
