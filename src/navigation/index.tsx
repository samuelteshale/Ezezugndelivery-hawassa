import React, { useEffect } from 'react';
import BottomNavigator from './bottom-navigator';
import MainNavigator from './main-navigation';
import { NavigationContainer } from '@react-navigation/native';
import AuthSheet from '../containers/Main/AuthSheet';
import useAuthStore from '../store/authStore';
import { getData } from '../store/storage';
import { useUserStore } from '../store/userStore';
const RootNavigation = () => {
  const { modalVisible } = useAuthStore();
  const { setUser } = useUserStore();
  useEffect(() => {
    const fetchAndSetUser = async () => {
      const _user = await getData('user');
      if (_user) {
        const parsedUser = JSON.parse(_user);
        setUser(parsedUser);
      } else {
        setUser(undefined);
      }
    };

    fetchAndSetUser();
  }, []);

  return (
    <NavigationContainer>
      <MainNavigator />
      {modalVisible ? <AuthSheet /> : null}
    </NavigationContainer>
  );
};
export default RootNavigation;
