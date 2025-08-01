import React from 'react';
import { View, TouchableOpacity, StyleSheet, Image, Text } from 'react-native';
import Images from '../../assets';
import { useNavigation } from '@react-navigation/native';
import Font from '../../assets/fonts/Typography';
import Colors from '../../style/Colors';
interface IGoback {
  title: string;
}
const GoBack: React.FC<IGoback> = ({ title }) => {
  const navigation = useNavigation();
  const goBack = () => {
    navigation.goBack();
  };
  return (
    <View style={style.container}>
      <TouchableOpacity onPress={goBack} style={{ paddingRight: 7, paddingVertical: 7 }}>
        <Image source={Images.backArrow} style={style.backArrowStyle} />
      </TouchableOpacity>
      <Text style={style.titleLabel}>{title}</Text>
    </View>
  );
};

export default GoBack;

const style = StyleSheet.create({
  backArrowStyle: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
    // marginStart: 10,
    marginTop: 1,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleLabel: {
    fontSize: 18,
    fontFamily: Font.Bold,
    color: Colors.BLACK,
    textAlign: 'left',
    marginStart: 15,
    marginTop: -2,
  },
});
