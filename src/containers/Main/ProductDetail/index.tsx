import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  Dimensions,
  StatusBar,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Share,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import Colors from '../../../style/Colors';
import Font from '../../../assets/fonts/Typography';
import Images from '../../../assets';
import Button from '../../../components/Button';
import GoBack from '../../../components/GoBack';
import styles from './style';
import { useRequest } from '../../../hooks/useRequest';
import { fetchAllRestaurantsDetail$ } from '../../../api/Restaurants/restaurantDetail';

const ProductDetail = ({ navigation, route }) => {
  const { restaurantData } = route?.params;

  const [focusedImage, setFocusedImage] = useState(null);
  const [restaurantDetail, setRestaurantDetail] = useState([]);
  const [selectedItems, setSelectedItems] = useState({});

  const getRestaurantDetailReq = useRequest();

  const fetchRestaurantDetail = async () => {
    getRestaurantDetailReq.doRequest(fetchAllRestaurantsDetail$(restaurantData._id));
  };

  useEffect(() => {
    fetchRestaurantDetail();
  }, []);

  const calculateTotalPrice = () => {
    return Object.entries(selectedItems).reduce((total, [itemId, quantity]) => {
      const item = restaurantDetail?.items?.find((item) => item._id === itemId);
      return total + (item?.price || 0) * quantity;
    }, 0);
  };

  const formatOrderItems = () => {
    console.log('Selected Items restaurantData', restaurantData);
    return {
      restaurant_id: restaurantData._id,
      deliveryCharge: restaurantData?.deliveryCharge,
      packageFee: restaurantData?.packageFee,
      cover: restaurantData?.cover,
      name: restaurantData?.name,
      description: restaurantData?.description,
      order: Object.entries(selectedItems).map(([itemId, quantity]) => {
        const item = restaurantDetail?.items?.find((item) => item._id === itemId);
        return {
          item_id: itemId,
          quantity: quantity,
          price: (item?.price || 0) * quantity,
          name: item?.name,
          description: item?.description,
          cover: item?.cover || restaurantData?.cover,
          packageFee: item?.packageFee,
          deliveryCharge: item?.deliveryCharge,
        };
      }),
      total: calculateTotalPrice(),
    };
  };

  const incrementItemQuantity = (itemId) => {
    setSelectedItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const decrementItemQuantity = (itemId) => {
    setSelectedItems((prev) => {
      const newQuantity = (prev[itemId] || 0) - 1;
      const newItems = { ...prev };
      if (newQuantity <= 0) {
        delete newItems[itemId];
      } else {
        newItems[itemId] = newQuantity;
      }
      return newItems;
    });
  };

  useEffect(() => {
    let subscribe = true;
    if (subscribe && getRestaurantDetailReq.isSuccess) {
      console.log(
        'Fetch Restaurant Detail Response',
        JSON.stringify(getRestaurantDetailReq.response),
      );
      setRestaurantDetail(getRestaurantDetailReq?.response);
    }
    return () => {
      subscribe = false;
    };
  }, [getRestaurantDetailReq.isSuccess]);

  const handleImagePress = (image) => {
    setFocusedImage(image);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'https://www.ezezugndelivery.et/',
      });
    } catch (error) {
      console.error(error.message);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => handleImagePress(item.image)}
      style={[
        styles.imageThumbnail,
        {
          borderWidth: item.image === focusedImage ? 1 : 3,
          borderColor: item.image === focusedImage ? '#000000' : '#F9F9F9',
        },
      ]}
    >
      <Image source={{ uri: restaurantData?.cover }} style={styles.thumbnailImage} />
    </TouchableOpacity>
  );

  const renderVariantItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.imageThumbnail,
        {
          marginVertical: 10,
          height: 120,
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
          flex: 1,
        },
      ]}
    >
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View style={{ flex: 1, flexDirection: 'row' }}>
          <Image source={{ uri: item?.cover }} style={styles.thumbnailImage} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ marginStart: 10 }}>
              <Text style={quantityStyles.variantText}>{item?.name}</Text>
              <Text style={quantityStyles.variantText}>{item?.price} Birr</Text>
            </View>
          </View>
        </View>
      </View>
      <View style={{ flex: 0.4, alignItems: 'center' }}>
        {selectedItems[item._id] ? (
          <View style={quantityStyles.quantityContainer}>
            <TouchableOpacity
              onPress={() => decrementItemQuantity(item._id)}
              style={quantityStyles.quantityButton}
            >
              <Text style={quantityStyles.quantityButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={quantityStyles.quantityText}>{selectedItems[item._id]}</Text>
            <TouchableOpacity
              onPress={() => incrementItemQuantity(item._id)}
              style={quantityStyles.quantityButton}
            >
              <Text style={quantityStyles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            onPress={() => incrementItemQuantity(item._id)}
            style={quantityStyles.addButton}
          >
            <Text style={quantityStyles.addButtonText}>Add</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.WHITE} barStyle={'dark-content'} />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <GoBack title="Restaurant Detail" />
        <TouchableOpacity
          onPress={handleShare}
          style={{ alignSelf: 'flex-end', marginRight: 10, bottom: 8 }}
        >
          <Image source={Images.share} style={{ width: 20, height: 20, resizeMode: 'contain' }} />
        </TouchableOpacity>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Dimensions.get('screen').height / 8 }}
      >
        <View style={[styles.section, { alignItems: 'center', borderRadius: 8 }]}>
          <Image source={{ uri: restaurantData?.cover }} style={styles.mainImage} />
        </View>
        <View style={styles.section}>
          <FlatList
            data={[1, 2, 3, 4]}
            horizontal
            showsHorizontalScrollIndicator={true}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderItem}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 20,
          }}
        >
          <Text style={styles.productName}>{restaurantData?.name}</Text>
          <Text style={{ color: Colors.SECONDARY, fontFamily: Font.Bold, fontSize: 18 }}>
            {restaurantData?.description}
          </Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.variantTitle}>Variants Foods</Text>
          {getRestaurantDetailReq.isLoading ? (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <ActivityIndicator size="large" color={Colors.PRIMARY} />
            </View>
          ) : (
            <FlatList
              data={restaurantDetail?.items}
              showsHorizontalScrollIndicator={true}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderVariantItem}
              ListEmptyComponent={() => (
                <View
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: Dimensions.get('screen').height / 3,
                  }}
                >
                  <Text style={{ color: Colors.BLACK }}>No Data found ! Please Try Again</Text>
                </View>
              )}
            />
          )}
        </View>
      </ScrollView>
      {Object.keys(selectedItems).length > 0 ? (
        <View style={styles.btnCon}>
          <View style={{ width: '100%' }}>
            <Button
              onPress={() => {
                const orderData = formatOrderItems();
                const firstItem = orderData.order[0];

                console.log('Order Data IN Product Detail Page', orderData);

                navigation.navigate('OrderConfirm', {
                  orderItems: orderData,
                  selectedVarients: firstItem,
                  location: restaurantDetail?.restaurant?.location?.coordinates,
                  type: Object.keys(selectedItems).length > 1 ? 'multiple' : 'multiple',
                  quantity: firstItem.quantity,
                });
              }}
              title={'Order Now'}
            />
          </View>
        </View>
      ) : null}
    </View>
  );
};

export default ProductDetail;

const quantityStyles = StyleSheet.create({
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 5,
  },
  quantityButton: {
    width: 30,
    height: 30,
    backgroundColor: Colors.PRIMARY,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    color: Colors.WHITE,
    fontSize: 18,
    fontFamily: Font.Bold,
  },
  quantityText: {
    marginHorizontal: 10,
    fontSize: 16,
    fontFamily: Font.Bold,
    color: Colors.BLACK,
  },
  addButton: {
    backgroundColor: Colors.PRIMARY,
    padding: 10,
    borderRadius: 8,
    width: '80%',
  },
  addButtonText: {
    color: Colors.WHITE,
    textAlign: 'center',
    fontFamily: Font.Bold,
  },
  variantText: {
    fontSize: 16,
    fontFamily: Font.Bold,
    color: Colors.BLACK,
    marginBottom: 5,
  },
});
