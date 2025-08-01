import React, { useState, useEffect } from 'react';
import {
  FlatList,
  Image,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import style from './style';
import CheckBox from '@react-native-community/checkbox';
import Images from '../../../assets';
import Colors from '../../../style/Colors';
import Divider from '../../../components/Divider';
import Button from '../../../components/Button';
import GoBack from '../../../components/GoBack';
import { StatusBar } from 'react-native';
import Font from '../../../assets/fonts/Typography';
import { useRequest } from '../../../hooks/useRequest';
import * as yup from 'yup';

//shipping Location

import Geolocation from '@react-native-community/geolocation';

//api
import { getAddress$ } from '../../../api/Address/fetchAddress';
import { addAddress$ } from '../../../api/Address/addAddress';
import { updateAddress$ } from '../../../api/Address/updateAddress';
import { addOrder$ } from '../../../api/Order/addOrder';
import { createTransaction$ } from '../../../api/Transaction/createTransaction';

//component
import LoadingComponent from '../../../components/LoadingComponent';
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import haversine from 'haversine';
import { useUserStore } from '../../../store/userStore';
import useAuthStore from '../../../store/authStore';
import PhoneInput from '../../../components/PhoneInput';

interface TextInputRowComponentProps {
  title: string;
  placeholder: string;
  countryCode: string;
  value: string;
  error: string;
  name: string;
  keyboardType: string;
  setShippingInfo: React.Dispatch<React.SetStateAction<IShippingInfo>>;
}

interface IShippingInfo {
  fullName: string;
  phoneNumber: number;
  countryCode: string;
    phoneCode: string;
  email: string;
  city: string;
}

interface ShippingMethodComponentProps {
  title: string;
  description: string;
  selectedShippingMethod: string;
  selectedShippingAddress: string;
  setSelectedShippingMethod: React.Dispatch<React.SetStateAction<string>>;
  setSelectedShippingAddress: React.Dispatch<React.SetStateAction<string>>;
}

const Shipping = ({ navigation, route }) => {
  const {
    selectedVarients,
    location = [],
    type,
    quantity,
    orderItems = [],
    restaurantID,
    isSpecialOrder,
    total,
    quantitys,
  } = route?.params;

  //console.log('Order Items In Shipping ===>', route?.params);

  const [selectedShippingMethod, setSelectedShippingMethod] = useState('Delivery');
  const [selectedShippingAddress, setSelectedShippingAddress] = useState('');
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  const [userLoactions, setUserLocations] = useState([]);

  const { closeModal, modalVisible, openModal } = useAuthStore();

  const { user } = useUserStore(({ user }) => ({ user }));

  const fetchLocationReq = useRequest();
  const createTransactionReq = useRequest();
  const addLocationReq = useRequest();
  const updateLocationReq = useRequest();
  // const [currentLocation, setCurrentLocation] = useState({
  //   latitude: 0,
  //   longitude: 0,
  // });

  //console.log('User Data', user);

  // useEffect(() => {
  //   getCurrentLocation();
  // }, []);

  // const getCurrentLocation = () => {
  //   const requestLocationPermission = async () => {
  //     let permission;
  //     let result;
  //     try {
  //       if (Platform.OS === 'android') {
  //         // Request foreground location permission for Android
  //         permission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
  //       } else if (Platform.OS === 'ios') {
  //         // Request location permission when in use for iOS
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
  //       setCurrentLocation({ latitude: latitude, longitude: longitude });
  //     });
  //   };

  //   fetchCurrentLocation();
  // };

  // useEffect(() => {
  //   //fetchLocation();
  // }, []);

  // const fetchLocation = () => {
  //   fetchLocationReq.doRequest(getAddress$());
  // };

  useEffect(() => {
    if (user) {
    } else {
      openModal();
    }
  }, []);

  // useEffect(() => {
  //   let subscribe = true;

  //   if (subscribe && fetchLocationReq.isSuccess) {
  //     console.log('Fetch Location Response', fetchLocationReq.response);
  //     setUserLocations(fetchLocationReq.response);
  //   }
  //   return () => {
  //     subscribe = false;
  //   };
  // }, [fetchLocationReq.isSuccess]);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    phoneNumber: '',
    //email: '',
    countryCode: '',
    phoneCode: '',
    city: '',
    note: '',
  });

  const [errors, setErrors] = useState({
    fullName: '',
    phoneNumber: '',
    // email: '',
    city: '',
    note: '',
  });

  const validationSchema = yup.object().shape({
    //email: yup.string().email('Invalid email address').required('Email is required'),
    fullName: yup.string().required('Full name is required'),
    phoneNumber: yup.string().required('Phone Number is required'),
    city: yup.string().required('Address is required'),
  });

  const handlePlaceOrder = async () => {
    //console.log('Shipping info', shippingInfo);
    //  navigation.navigate('Success');

    try {
      await validationSchema.validate(shippingInfo, { abortEarly: false });
      console.log('Shipping info', shippingInfo);
      setErrors({});
      if (user) {
        createOrder();
      } else {
        openModal();
      }
    } catch (validationErrors) {
      const formattedErrors = validationErrors.inner.reduce((acc, error) => {
        acc[error.path] = error.message;
        return acc;
      }, {});
      setErrors(formattedErrors);
    }
  };

  const calculateSubtotal = () => {
    if (type === 'multiple' && orderItems?.length > 0) {
      return orderItems.reduce((total, item) => total + item.price, 0);
    }
    if (isSpecialOrder) {
      return selectedVarients.price * quantitys;
    }
    return selectedVarients.price * quantitys;
  };

  const calculatePackageFee = () => {
    if (type === 'multiple' && orderItems?.length > 0) {
      return orderItems.reduce((total, item) => total + item.packageFee * item.quantity, 0);
    }
    if (isSpecialOrder) {
      return selectedVarients.item_id.packageFee * quantitys;
    }
    return selectedVarients.packageFee * quantitys;
  };

  const calculateDeliveryCharge = () => {
    if (type === 'multiple' && orderItems?.length > 0) {
      return orderItems[0].deliveryCharge || 0;
    }
    if (isSpecialOrder) {
      return selectedVarients.item_id.deliveryCharge || 0;
    }
    return selectedVarients.deliveryCharge || 0;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateDeliveryCharge() + calculatePackageFee();
  };

  // In your createOrder function
  const createOrder = () => {
    let orderPayload;
    let restaurantId;

    if (type === 'multiple' && orderItems?.length > 0) {
      console.log('Multiple Item Case Here', orderItems);
      console.log('Multiple Selected Varients', selectedVarients);
      // Handle multiple items case
      orderPayload = [
        {
          item_id: orderItems.map((item) => item.item_id),
          quantity: orderItems.reduce((total, item) => total + (item.quantity || 0), 0),
          price: orderItems.reduce((acc, item, index) => {
            acc[`price${index + 1}`] = item.price;
            return acc;
          }, {}),
        },
      ];
      console.log('Multiple Order Payload', orderPayload);
      restaurantId = orderItems.restaurant_id ? orderItems.restaurant_id : restaurantID;
    } else if (isSpecialOrder) {
      // Handle special order case
      orderPayload = [
        {
          item_id: [selectedVarients.item_id._id],
          quantity: quantitys,
          price: {
            price1: selectedVarients.price,
          },
        },
      ];
      restaurantId = selectedVarients.restaurant_id._id;
    } else {
      console.log('Single Item Case Here', selectedVarients);
      // Handle single item case
      orderPayload = [
        {
          item_id: [selectedVarients._id],
          quantity: quantitys,
          price: {
            price1: selectedVarients.price,
          },
        },
      ];
      restaurantId = selectedVarients.restaurant_id._id;
    }

    const orderData = {
      restaurant_id: restaurantId,
      phoneNo: shippingInfo.phoneNumber,
      instruction: shippingInfo.note,
      name: shippingInfo.fullName,
      order: orderPayload,
      status: 'pending',
      address: shippingInfo.city,
      total: calculateSubtotal(),
      grandTotal: calculateTotal(),
      packageFee: calculatePackageFee(),
      deliveryCharge: calculateDeliveryCharge(),
      payment_status: false,
      payment_mode: 'cash',
    };

    console.log('Order Data Payload', JSON.stringify(orderData));
    createTransactionReq.doRequest(addOrder$(orderData, user?.token));
  };

  useEffect(() => {
    let subscribe = true;
    if (subscribe && createTransactionReq.isSuccess) {
      console.log('Create Transaction Response', JSON.stringify(createTransactionReq.response));
      navigation.navigate('Success', { successResponse: createTransactionReq.response });
    }
    return () => {
      subscribe = false;
    };
  }, [createTransactionReq.isSuccess]);

  const onChangeText = (name: string, value: string) => {
    setErrors({ ...errors, [name]: '' });
    if (name == 'fullName' || name == 'city' || name == 'note') {
      setShippingInfo({
        ...shippingInfo,
        [name]: value.trim(),
      });
      return;
    } else if (name == 'phoneNumber') {
      setShippingInfo({
        ...shippingInfo,
        [name]: value.replace(/\D/g, ''),
      });
      return;
    } else if (name == 'email') {
      setShippingInfo({
        ...shippingInfo,
        [name]: value,
      });
    }
  };

  // const calculateDeliveryFee = (startCoords: any, endCoords: any) => {
  //   //console.log('Start Coords', JSON.stringify(startCoords));
  //   // console.log('End Coords', JSON.stringify(endCoords));
  //   // Calculate distance in kilometers
  //   const distanceInKilometers = haversine(startCoords, endCoords, { unit: 'km' });

  //   // Base fee per kilometer
  //   const baseFeePerKilometer = distanceInKilometers <= 1 ? 25 : 35;

  //   // Multiply the fee by the distance (round up to nearest kilometer if needed)
  //   const deliveryFee = Math.ceil(distanceInKilometers) * baseFeePerKilometer;

  //   return deliveryFee;
  // };

  const renderCheckoutItems = () => {
    if (type === 'multiple' && orderItems) {
      return orderItems.map((item, index) => (
        <CheckoutItem key={index} item={item} quantity={item.quantity || quantity} type={type} />
      ));
    }
    return <CheckoutItem item={selectedVarients} quantity={quantity} type={type} />;
  };

  return (
    <View style={style.container}>
      <StatusBar backgroundColor={'#f9f9f9'} barStyle={'dark-content'} />
      <GoBack title={'Delivery Info'} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* <CheckoutItem item={selectedVarients} quantity={quantity} type={type} /> */}
        <View style={style.checkoutItemsContainer}>{renderCheckoutItems()}</View>
        <View style={style.shippingInfoContainer}>
          <Text style={style.shippingInfoLabel}>Delivery Info</Text>
          <TextInputRowComponent
            title={'Full Name'}
            placeholder={'Enter Your Full Name'}
            error={errors.fullName}
            countryCode={''}
            name={'fullName'}
            keyboardType={'default'}
            onChangeText={onChangeText}
            value={shippingInfo.fullName}
          />
          {/* <TextInputRowComponent
            title={'Phone Number'}
            placeholder={'Enter Your Phone Number'}
            countryCode={'251'}
            error={errors.phoneNumber}
            name={'phoneNumber'}
            keyboardType={'phone-pad'}
            onChangeText={onChangeText}
            maxLength={10}
            value={shippingInfo.phoneNumber}
          /> */}
           <PhoneInput
          placeholder="90000000"
          title="Phone Number"
          value={shippingInfo.phoneNumber}
          setValue={(text) => {
            setShippingInfo({ ...shippingInfo, phoneNumber: text.replace(/\s+/g, '') });
            setErrors({});
          }}
          code={shippingInfo.countryCode}
          setCode={(countryCode, phoneCode) => {
            setShippingInfo({ ...shippingInfo, countryCode, phoneCode });
          }}
          setPhoneCode={(text) => setInfo({ ...shippingInfo, phoneCode: text })}
          error={errors.phoneNumber}
          keyboardType="number-pad"
          maxLength={10}
        />

          <TextInputRowComponent
            title={'Address'}
            placeholder={'Enter Your Address'}
            countryCode={''}
            value={shippingInfo.city}
            name={'city'}
            keyboardType={'default'}
            onChangeText={onChangeText}
            error={errors.city}
          />

          <TextInputRowComponent
            title={'Instruction'}
            placeholder={'Enter additional your Instruction'}
            countryCode={''}
            value={shippingInfo.note}
            name={'note'}
            keyboardType={'default'}
            onChangeText={onChangeText}
            error={errors.note}
          />
          <View style={style.termandconditionView}>
            <CheckBox
              disabled={false}
              value={toggleCheckBox}
              onValueChange={(newValue) => setToggleCheckBox(newValue)}
              boxType="square"
              tintColor=""
              tintColors={{ true: Colors.PRIMARY, false: '#9a9a9a' }}
            />
            <Text
              style={{
                fontFamily: Font.Regular,
                color: Colors.BLACK,
                opacity: 0.6,
                marginLeft: 10,
              }}
            >
              I agree to the Terms and Conditions
            </Text>
          </View>

          <View style={style.shippingMethodContainer}></View>
        </View>

        <View style={style.totalCartContainer}>
          <Text style={style.cartTotalLabel}>Totals</Text>
          <Divider />
          <View style={{ marginBottom: 15 }} />
          <View style={style.horizontalRender}>
            <Text style={style.titleLabel}>Subtotal</Text>
            <Text style={style.priceLabel}>{calculateSubtotal()} Birr</Text>
          </View>
          <View style={style.horizontalRender}>
            <Text style={style.titleLabel}>Delivery fee</Text>
            <Text style={style.priceLabel}>{calculateDeliveryCharge()} Birr</Text>
          </View>
          <View style={style.horizontalRender}>
            <Text style={style.titleLabel}>Packaging</Text>

            <Text style={style.priceLabel}>{calculatePackageFee()} Birr</Text>
          </View>
          <View style={{ marginBottom: 15 }} />
          <Divider />
          <View style={style.horizontalRender}>
            <Text style={style.titleLabel}>Total</Text>
            <Text style={style.priceLabel}>
              {calculateTotal()}
              Birr
            </Text>
          </View>
          <View style={{ marginBottom: 15 }} />
          <Button
            // onPress={() => {
            //   navigation.navigate('Success');
            // }}
            loading={createTransactionReq.isLoading}
            disabled={createTransactionReq.isLoading}
            onPress={handlePlaceOrder}
            title={'Place order'}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const ShippingMethodComponent: React.FC<ShippingMethodComponentProps> = ({
  title,
  description,
  selectedShippingMethod,
  setSelectedShippingMethod,
}) => {
  return (
    <TouchableOpacity
      onPress={() => setSelectedShippingMethod(title)}
      style={[
        style.shippingInnerContainer,
        { borderColor: title === selectedShippingMethod ? Colors.SECONDARY : '#E2E2E2' },
      ]}
    >
      <Text style={style.shippingInnerContainerTitleLabel}>{title}</Text>
      <Text style={{ color: Colors.BLACK, fontFamily: Font.Regular }}>{description}</Text>
    </TouchableOpacity>
  );
};

const TextInputRowComponent: React.FC<TextInputRowComponentProps> = ({
  title,
  placeholder,
  countryCode,
  value,
  error,
  name,
  onChangeText,
  keyboardType,
  maxLength,
}) => {
  return (
    <View style={style.tectInputRowContainer}>
      <Text style={style.textInputTitle}>{title}</Text>
      <View style={style.textInputContainer}>
        <TextInput
          style={{ color: Colors.BLACK, fontSize: 16, fontFamily: Font.Regular }}
          placeholderTextColor={'#cacaca'}
          placeholder={placeholder}
          keyboardType={keyboardType}
          onChangeText={(value) => onChangeText(name, value)}
          maxLength={maxLength || 100}
        />
      </View>
      {error ? <Text style={style.errorMessageLable}>{error}</Text> : null}
    </View>
  );
};

const CheckoutItem = ({ item, quantity, type }) => {
  //console.log('Item In Checkout ===>', item, 'Item Quantity ===>', item);
  return (
    <View style={style.checkoutItemcontainer}>
      <Image
        source={item?.cover ? { uri: item.cover } : Images.restaurant}
        style={style.itemImageStyle}
      />
      <View style={{ flex: 1, justifyContent: 'space-between' }}>
        <View>
          <Text style={style.itemNameLabel}>
            {type === 'multiple' ? item?.name : item?.item_id?.name || item?.name}
          </Text>
          <Text style={style.itemDescriptionLabel}>{item?.description}</Text>
        </View>
        <View
          style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Text style={{ color: Colors.BLACK, fontFamily: Font.Bold, fontSize: 16 }}>
            Quantity:
          </Text>
          <Text style={{ color: Colors.PRIMARY, fontFamily: Font.Bold, fontSize: 16 }}>
            {quantity}
          </Text>
        </View>
        <View
          style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Text style={{ color: Colors.BLACK, fontFamily: Font.Bold, fontSize: 16 }}>Total:</Text>
          <Text style={{ color: Colors.PRIMARY, fontFamily: Font.Bold, fontSize: 16 }}>
            {item?.price} Birr
          </Text>
        </View>
      </View>
    </View>
  );
};

// const CheckoutItem = ({ item, quantity, type }) => {
//   return (
//     <View style={style.checkoutItemcontainer}>
//       <Image source={Images.restaurant} style={style.itemImageStyle} />
//       <View style={{ flex: 1, justifyContent: 'space-between' }}>
//         <View>
//           <Text style={style.itemNameLabel}>{item?.name}</Text>
//           <Text style={style.itemDescriptionLabel}>{item?.description}</Text>
//         </View>
//         <View
//           style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
//         >
//           <Text style={{ color: Colors.BLACK, fontFamily: Font.Bold, fontSize: 16 }}>Total: </Text>
//           <Text style={{ color: Colors.PRIMARY, fontFamily: Font.Bold, fontSize: 16 }}>
//             {item?.price * quantity} Birr
//           </Text>
//         </View>
//       </View>
//     </View>
//   );
// };

export default Shipping;
