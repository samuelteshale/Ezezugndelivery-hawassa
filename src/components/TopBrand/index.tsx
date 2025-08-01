import React from 'react';
import { Image, ImageSourcePropType, TouchableOpacity } from 'react-native';
import style from './style';
interface IProductComponentProps {
  imageSource: ImageSourcePropType;
  onPress: () => void;
}
const TopProductComponent: React.FC<IProductComponentProps> = ({ imageSource, onPress }) => {
  return (
    <TouchableOpacity style={style.container} onPress={onPress}>
      <Image source={{ uri: imageSource }} style={style.imageStyle} />
    </TouchableOpacity>
  );
};

export default TopProductComponent;
