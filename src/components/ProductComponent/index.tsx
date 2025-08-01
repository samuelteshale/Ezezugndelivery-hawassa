import React from 'react';
import { Image, ImageBackground, ImageSourcePropType, Text, TouchableOpacity } from 'react-native';
import style from './style';
import { View } from 'react-native';
import Images from '../../assets';
import { Rating } from 'react-native-ratings';

interface IProductComponentProps {
  imageSource: ImageSourcePropType;
  navigation: any;
  item: IProductComponentProps;
  onPressWishList: any;
}

interface IProductComponentProps {
  __v: number;
  _id: string;
  createdAt: string;
  description: string;
  discountPercentage: number;
  enabled: boolean;
  imageGallery: string[];
  inlocalStock: boolean;
  isDeleted: boolean;
  isFeatured: boolean;
  lastModified: string;
  productID: string;
  productName: string;
  rating: number;
  subCategoryID: string;
  totalRating: number;
  totalReview: number;
  variants: Variant;
}

interface Variant {
  price: number;
  _id: string;
  size: string;
  color?: string;
  image: string;
}

const ProductComponent: React.FC<IProductComponentProps> = ({
  navigation,
  imageSource,
  item,
  onPressWishList,
}) => {
  //console.log('item variants', item);
  return (
    <TouchableOpacity
      style={style.container}
      onPress={() => {
        navigation.navigate('ProductDetail', { restaurantData: item });
      }}
    >
      <ImageBackground
        source={{ uri: item?.cover }}
        style={style.imageStyle}
        imageStyle={{ resizeMode: 'contain' }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* <View
            style={[
              style.discountContainer,
              { backgroundColor: item?.discountPercentage <= 0 ? 'transparent' : '#f6f6f6' },
            ]}
          >
            <Text style={style.discountLabel}>10% OFF</Text>
          </View> */}
          {/* <TouchableOpacity
            onPress={() => onPressWishList(item?._id)}
            style={{
              backgroundColor: 'white',
              height: 30,
              width: 30,
              borderRadius: 100,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Image source={Images.wishListActive} style={{ height: 20, width: 20 }} />
          </TouchableOpacity> */}
        </View>
      </ImageBackground>
      <Text numberOfLines={2} style={style.productNameLabel}>
        {item?.name}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
        {/* {item?.variants[0]?.discountedPrice > 0 ? (
          <Text style={style.productdiscountPriceLabel}>
            {item?.variants[0]?.discountedPrice} Birr
          </Text>
        ) : (
          ''
        )} */}
        <Rating
          type="star"
          ratingCount={item?.rating || 2}
          style={{ paddingVertical: 5 }}
          startingValue={item?.rating}
          imageSize={10}
          tintColor="#FFD700"
        />
      </View>
      <Text style={style.productPriceLabel}>{item?.address}</Text>
    </TouchableOpacity>
  );
};

export default ProductComponent;
