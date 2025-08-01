import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomNavigator from './bottom-navigator';
import HomePage from '../containers/Main/Home';
import Profile from '../containers/Profile';
import CartPage from '../containers/Main/Cart';
import ProductDetail from '../containers/Main/ProductDetail';
import Reviews from '../containers/Main/Reviews';
import RateProduct from '../containers/Main/RateProduct';
import OrderConfirm from '../containers/Main/OrderConfirm';
import Shipping from '../containers/Main/Shipping';
import AuthSheet from '../containers/Main/AuthSheet';
import SubCatagories from '../containers/Main/SubCatagories';
import Products from '../containers/Main/Products';
import Success from '../containers/Main/Success';
import AddLocation from '../containers/Main/AddLocation';
import OrderDetail from '../containers/Main/OrderDetail';
import WebViewScreen from '../containers/Main/WebView';

const Stack = createNativeStackNavigator();

function MainNavigator() {
  return (
    <Stack.Navigator initialRouteName="MyTabs" screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="MyTabs"
        component={BottomNavigator}
        options={{ headerShown: false, animation: 'slide_from_right' }}
      />
      <Stack.Screen name="Home" component={HomePage} options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="Cart" component={CartPage} options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="Review" component={Reviews} options={{ animation: 'slide_from_right' }} />
      <Stack.Screen
        name="OrderConfirm"
        component={OrderConfirm}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Shipping"
        component={Shipping}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="RateProduct"
        component={RateProduct}
        options={{ animation: 'slide_from_right' }}
      />
      {/* <Stack.Screen
        name="AddLocation"
        component={AddLocation}
        options={{ animation: 'slide_from_right' }}
      /> */}
      <Stack.Screen
        name="AuthSheet"
        component={AuthSheet}
        options={{ headerShown: false, animation: 'slide_from_bottom' }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetail}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="WebView"
        component={WebViewScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="SubCatagories"
        component={SubCatagories}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Success"
        component={Success}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Products"
        component={Products}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="OrderDetail"
        component={OrderDetail}
        options={{ animation: 'slide_from_right' }}
      />
    </Stack.Navigator>
  );
}

export default MainNavigator;
