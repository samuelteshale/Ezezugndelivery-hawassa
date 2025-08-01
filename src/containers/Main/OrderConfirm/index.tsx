import React, { useEffect, useState } from 'react';
import { View, ScrollView, Text, Platform } from 'react-native';
import style from './style';
import ProductOrderConfirmComponent from '../../../components/OrderConfirmComponent';
import GoBack from '../../../components/GoBack';
import Divider from '../../../components/Divider';
import Button from '../../../components/Button';
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';
import haversine from 'haversine';

const OrderConfirm = ({ navigation, route }) => {
  const {
    orderItems,
    location = [],
    type = 'single',
    isSpecialOrder = false,
    total,
    quantitys = 1,
  } = route?.params;

  console.log('Order Items ===> ', JSON.stringify(route?.params));

  // const [currentLocation, setCurrentLocation] = useState({
  //   latitude: 0,
  //   longitude: 0,
  // });

  // useEffect(() => {
  //   getCurrentLocation();
  // }, []);

  // const getCurrentLocation = () => {
  //   const requestLocationPermission = async () => {
  //     let permission;
  //     let result;
  //     try {
  //       if (Platform.OS === 'android') {
  //         permission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
  //       } else if (Platform.OS === 'ios') {
  //         permission = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
  //       }

  //       if (permission) {
  //         result = await request(permission);
  //         return result === RESULTS.GRANTED;
  //       }
  //       return false;
  //     } catch (error) {
  //       return false;
  //     }
  //   };

  //   const fetchCurrentLocation = async () => {
  //     const hasPermission = await requestLocationPermission();
  //     if (!hasPermission) {
  //       console.log('Location permission not granted');
  //       return;
  //     }

  //     Geolocation.getCurrentPosition((position) => {
  //       const { latitude, longitude } = position.coords;
  //       setCurrentLocation({ latitude, longitude });
  //     });
  //   };

  //   fetchCurrentLocation();
  // };

  // const calculateDeliveryFee = (startCoords: any, endCoords: any) => {
  //   const distanceInKilometers = haversine(startCoords, endCoords, { unit: 'km' });
  //   const baseFeePerKilometer = distanceInKilometers <= 1 ? 25 : 35;
  //   const deliveryFee = Math.ceil(distanceInKilometers) * baseFeePerKilometer;
  //   return deliveryFee;
  // };

  const calculateSubtotal = () => {
    if (type === 'multiple') {
      //console.log('Order Items  in calculateSubtotal ===> ', JSON.stringify(orderItems));
      return orderItems.order.reduce((total, item) => total + item.price, 0);
    }
    return isSpecialOrder ? total : orderItems?.price * quantitys;
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    // const deliveryFee = calculateDeliveryFee(
    //   { latitude: currentLocation.latitude, longitude: currentLocation.longitude },
    //   {
    //     latitude: location[1],
    //     longitude: location[0],
    //   },
    // );
    // return (
    //   subtotal +
    //   (isSpecialOrder
    //     ? orderItems?.item_id?.deliveryCharge
    //     : orderItems?.deliveryCharge
    //     ? orderItems?.deliveryCharge
    //     : orderItems?.item_id?.deliveryCharge) +
    //   (isSpecialOrder
    //     ? orderItems?.item_id?.packageFee
    //     : type === 'multiple'
    //     ? orderItems.order.reduce((total, item) => total + item.packageFee * item.quantity, 0)
    //     : orderItems?.packageFee * quantitys) +
    //   (orderItems?.item_id
    //     ? type === 'multiple'
    //       ? orderItems.order.reduce((total, item) => total + item.packageFee * item.quantity, 0)
    //       : orderItems?.item_id?.packageFee * quantitys
    //     : 0)
    // );
    const calculateDeliveryCharge = () => {
      if (isSpecialOrder) {
        return orderItems?.item_id?.deliveryCharge || 0;
      }
      return orderItems?.deliveryCharge || orderItems?.item_id?.deliveryCharge || 0;
    };

    const calculatePackageFee = () => {
      if (isSpecialOrder) {
        return orderItems?.item_id?.packageFee || 0;
      }
      if (type === 'multiple') {
        return orderItems.order.reduce((total, item) => total + item.packageFee * item.quantity, 0);
      }
      return (orderItems?.packageFee || 0) * quantitys;
    };

    const calculateItemPackageFee = () => {
      if (isSpecialOrder) {
        return orderItems?.item_id?.packageFee || 0;
      }
      if (orderItems?.item_id) {
        if (type === 'multiple') {
          return orderItems.order.reduce(
            (total, item) => total + item.packageFee * item.quantity,
            0,
          );
        }
        return (orderItems?.item_id?.packageFee || 0) * quantitys;
      }
      return 0;
    };

    return subtotal + calculateDeliveryCharge() + calculatePackageFee() + calculateItemPackageFee();
  };

  const renderOrderItems = () => {
    if (type === 'multiple') {
      return orderItems.order.map((item, index) => (
        <ProductOrderConfirmComponent
          key={index}
          item={{
            name: item.name,
            price: item.price / item.quantity,
            cover: item.cover,
            description: item.description,
          }}
          quantity={item.quantity}
          isMultiple={true}
          // onPress={}
        />
      ));
    }

    return (
      <ProductOrderConfirmComponent
        item={orderItems}
        quantity={
          type === 'multiple'
            ? 1
            : orderItems.quantity
            ? orderItems.quantity
            : isSpecialOrder
            ? quantitys
            : quantitys
        }
        isSpecialOrder={isSpecialOrder}
        isMultiple={false}
      />
    );
  };

  return (
    <View style={style.container}>
      <ScrollView>
        <GoBack title={'Confirm Order'} />
        <View style={style.productsRenderContainer}>{renderOrderItems()}</View>
        <View style={{ marginHorizontal: 8 }}>
          <Divider />
        </View>
        <View style={style.cartTotalContainer}>
          <View style={{ marginBottom: 15 }} />
          <View style={style.horizontalRender}>
            <Text style={style.titleLabel}>Subtotal</Text>
            <Text style={style.priceLabel}>{calculateSubtotal()} Birr</Text>
          </View>
          <View style={style.horizontalRender}>
            <Text style={style.titleLabel}>Delivery Fee</Text>
            <Text style={style.priceLabel}>
              {orderItems?.deliveryCharge
                ? orderItems?.deliveryCharge
                : orderItems?.item_id?.deliveryCharge
                ? orderItems?.item_id?.deliveryCharge
                : 0}{' '}
              Birr
            </Text>
          </View>
          <View style={style.horizontalRender}>
            <Text style={style.titleLabel}>Packaging</Text>
            <Text style={style.priceLabel}>
              {type === 'multiple'
                ? orderItems.order.reduce(
                    (total, item) => total + item.packageFee * item.quantity,
                    0,
                  )
                : orderItems?.packageFee
                ? orderItems?.packageFee * quantitys
                : orderItems?.item_id?.packageFee
                ? orderItems?.item_id?.packageFee * quantitys
                : 0}{' '}
              Birr
            </Text>
          </View>
          <View style={{ marginBottom: 15 }} />
          <Divider />
          <View style={style.horizontalRender}>
            <Text style={style.titleLabel}>Total</Text>
            <Text style={style.priceLabel}>{calculateTotal()} Birr</Text>
          </View>
          <View style={{ marginBottom: 40 }} />
          <Button
            onPress={() =>
              navigation.navigate('Shipping', {
                selectedVarients: type === 'multiple' ? orderItems.order[0] : orderItems,
                orderItems: type === 'multiple' ? orderItems.order : null,
                restaurantID: orderItems.restaurant_id,
                type: type,
                location: location,
                quantity:
                  type === 'multiple'
                    ? 1
                    : orderItems.quantity
                    ? orderItems.quantity
                    : isSpecialOrder
                    ? quantitys
                    : quantitys,
                isSpecialOrder: isSpecialOrder,
                quantitys: quantitys,
                total: calculateTotal(),
              })
            }
            title={'Proceed To Checkout'}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default OrderConfirm;
