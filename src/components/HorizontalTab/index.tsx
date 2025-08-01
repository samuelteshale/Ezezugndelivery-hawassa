import React from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import { Styles } from './style';
import Images from '../../assets';
import { Divider } from '@react-native-material/core';

interface HorizontalTabItem {
  name: string;
  icon: any;
  value?: string;
  actionIcon?: string;
  onPress(): void;
}
const HorizontalTab: React.FC<HorizontalTabItem> = (props) => {
  const { name, icon, value, actionIcon, onPress } = props;
  return (
    <View>
      <TouchableOpacity style={Styles.mainContainer} onPress={onPress}>
        <View style={[Styles.container]}>
          <View style={Styles.iconStyle}>
            <Image source={icon} style={Styles.icon} />
          </View>
          <View style={Styles.basicInfoView}>
            <Text style={Styles.name}>{name}</Text>
          </View>
        </View>
        <View style={Styles.lableContainer}>
          {actionIcon !== 'lang' ? (
            <Image source={Images.chevronRight} style={{ width: 22, height: 22 }} />
          ) : (
            <Text style={Styles.value}>{value}</Text>
          )}
        </View>
      </TouchableOpacity>
      <Divider />
    </View>
  );
};
export default HorizontalTab;
