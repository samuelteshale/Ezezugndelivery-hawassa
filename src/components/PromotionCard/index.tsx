import React from 'react';
import { ImageBackground, ImageSourcePropType, TouchableOpacity } from 'react-native';
import style from './style';

interface IPromotionCardProps {
  imageSource: ImageSourcePropType;
}

const PromotionCard: React.FC<IPromotionCardProps> = ({ imageSource }) => {
  return (
    <TouchableOpacity>
      <ImageBackground
        source={{ uri: imageSource }}
        style={style.container}
        imageStyle={{ borderRadius: 8 }}
      />
    </TouchableOpacity>
  );
};

export default PromotionCard;
