import React from 'react';
import { Dimensions, Image, ImageSourcePropType, Text, TouchableOpacity } from 'react-native';
import style from './style';
import { View } from 'react-native';
import { Avatar } from '@react-native-material/core';
import Images from '../../assets';
import Font from '../../assets/fonts/Typography';
import Colors from '../../style/Colors';
interface IPromotionCardProps {
  imageSource: ImageSourcePropType;
  onPress: () => void;
  name: string;
  imageSize: number;
  price: number;
  mainPrice: number;
  discount: number;
  item: any;
  isFromHomePage: boolean;
}

const CategoriesComponent: React.FC<IPromotionCardProps> = ({
  imageSource,
  onPress,
  name,
  imageSize = '',
}) => {
  return (
    <TouchableOpacity style={[style.container]} onPress={onPress}>
      <Image source={{ uri: imageSource }} style={[style.imageStyle]} />
      <Text
        style={[style.productNameLabel, { fontFamily: Font.Bold, marginTop: 10, fontSize: 17 }]}
      >
        {name}
      </Text>
    </TouchableOpacity>
  );
};

export const SpecialOffersComponent: React.FC<IPromotionCardProps> = ({
  imageSource,
  onPress,
  name,
  imageSize = '',
  price,
  mainPrice,
  selectedQuantity,
  setSelectedQuantity,
  discount,
  item,
  isFromHomePage = false,
}) => {
  const [quantity, setQuantity] = React.useState(1);

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  return (
    <TouchableOpacity style={style.specialOffersContainer} onPress={() => onPress(quantity)}>
      <Image
        source={{ uri: item?.item_id?.cover || item?.cover }}
        style={[
          style.specialOffersImageStyle,
          { width: imageSize ? Dimensions.get('screen').width / 2.5 : 140, resizeMode: 'cover' },
        ]}
      />
      {discount ? (
        <View
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            backgroundColor: Colors.PRIMARY,
            borderRadius: 10,
            paddingHorizontal: 10,
            paddingVertical: 5,
          }}
        >
          <Text style={{ color: Colors.WHITE }}>
            {discount}
            {discount ? '% off' : null}
          </Text>
        </View>
      ) : null}
      {/* <Text style={style.specialOffersProductNameLabel}>{price}</Text> */}

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          // justifyContent: 'space-between',
          marginEnd: 10,
        }}
      >
        <Text
          style={[
            style.specialOffersProductNameLabel,
            { fontFamily: Font.Bold, color: Colors.PRIMARY },
          ]}
        >
          {!isFromHomePage ? (mainPrice || item?.price) * quantity : mainPrice || item?.price} ETB
        </Text>
        <Text
          style={[
            style.specialOffersProductNameLabel,
            { textDecorationStyle: 'dotted', textDecorationLine: 'line-through' },
          ]}
        >
          {price || mainPrice} ETB
        </Text>
      </View>
      <Text style={[style.specialOffersProductNameLabel, { fontFamily: Font.Bold }]}>
        {item?.item_id?.name || item?.name}
      </Text>
      <Text style={{ fontSize: 12, color: Colors.BLACK, marginTop: 5, marginStart: 5 }}>
        {item?.restaurant_id?.name || item?.restaurant_id?.name}
      </Text>

      {!isFromHomePage ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
          <TouchableOpacity
            onPress={handleDecrement}
            style={{
              backgroundColor: Colors.PRIMARY,
              borderRadius: 15,
              width: 30,
              height: 30,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: Colors.WHITE, fontSize: 20 }}>-</Text>
          </TouchableOpacity>

          <Text
            style={{
              marginHorizontal: 15,
              fontSize: 16,
              fontFamily: Font.Bold,
              color: Colors.BLACK,
            }}
          >
            {quantity}
          </Text>

          <TouchableOpacity
            onPress={handleIncrement}
            style={{
              backgroundColor: Colors.PRIMARY,
              borderRadius: 15,
              width: 30,
              height: 30,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: Colors.WHITE, fontSize: 20 }}>+</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </TouchableOpacity>
  );
};

export default CategoriesComponent;
