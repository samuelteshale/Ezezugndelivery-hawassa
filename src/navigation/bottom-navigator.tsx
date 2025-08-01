import React from 'react';
import { Image, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomePage from '../containers/Main/Home';
import Profile from '../containers/Main/Profile';
import CategoriesPage from '../containers/Main/Categories';
import Images from '../assets';
import Colors from '../style/Colors';
import CartPage from '../containers/Main/Cart';
import Font from '../assets/fonts/Typography';
import Orders from '../containers/Main/Orders';

interface ItabBar {
  icon: any;
}

const TabBarIcon: React.FC<ItabBar> = ({ icon }) => {
  return <Image source={icon} style={{ width: 20, height: 20, resizeMode: 'contain' }} />;
};

const Tab = createBottomTabNavigator();

function BottomNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, size }) => {
          let iconName;
          const rn = route.name;
          if (rn === 'Home') {
            iconName = focused ? Images.homeActive : Images.homeInActive;
          } else if (rn === 'Shops') {
            iconName = focused ? Images.categoryActive : Images.categoryInactive;
          } else if (rn === 'Cart') {
            iconName = focused ? Images.cartActive : Images.cartInactive;
          } else if (rn === 'Orders') {
            iconName = focused ? Images.orderActive : Images.orderInactive;
          } else if (rn === 'Profile') {
            iconName = focused ? Images.profileActive : Images.profileInactive;
          }
          return <TabBarIcon icon={iconName} size={size} />;
        },
        headerShown: false,
        tabBarStyle: {
          height: Platform.OS === 'ios' ? 75 : 55,
          borderTopRightRadius: 20,
          borderTopLeftRadius: 20,
          backgroundColor: Colors.WHITE,
          paddingBottom: 5,
        },
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: Colors.PRIMARY,
        tabBarInactiveTintColor: '#9a9a9a',
        tabBarLabelStyle: {
          fontSize: 14,
          fontFamily: Font.Regular,
          marginTop: 0,
          marginBottom: Platform.OS === 'ios' ? 10 : 0,
        },
      })}
    >
      <Tab.Screen name={'Home'} component={HomePage} />
      {/* <Tab.Screen name={'Shops'} component={CategoriesPage} /> */}
      {/* <Tab.Screen name={'Cart'} component={CartPage} /> */}
      <Tab.Screen name={'Orders'} component={Orders} />
      <Tab.Screen name={'Profile'} component={Profile} />
    </Tab.Navigator>
  );
}
export default BottomNavigator;
