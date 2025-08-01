import React, { useEffect } from 'react';
import { View, ScrollView, Text, StatusBar, TouchableOpacity, ImageBackground , Alert} from 'react-native';
import { Styles } from './style';
import Images from '../../../assets/index';
import HorizontalTab from '../../../components/HorizontalTab';
import { deleteAccount$ } from '../../../api/Auth/delete';
import Colors from '../../../style/Colors';
import Font from '../../../assets/fonts/Typography';
import { Avatar } from '@react-native-material/core';
import { Image } from 'react-native';
import useAuthStore from '../../../store/authStore';
import { useUserStore } from '../../../store/userStore';

function Profile({ navigation }): JSX.Element {
  const { closeModal, modalVisible, openModal } = useAuthStore();

  const { user, setUser, logout } = useUserStore(({ user, setUser, logout , deleteAccount}) => ({
    user,
    setUser,
    logout,
    deleteAccount,
  }));

  useEffect(() => {
    if (user) {
      console.log('User Data ==>', user);
    } else {
      openModal();
    }
  }, [user]);

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone.',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          style: 'destructive',
          onPress: async () => {
            try {
              if (!user?.token) {
                Alert.alert('Error', 'User not authenticated');
                return;
              }
  
              await deleteAccount$(user.token);
  
              setUser(undefined);
              logout();
              navigation.replace('Login'); // Redirect after deletion
            } catch (error) {
              console.error('Account deletion failed:', error);
              Alert.alert('Error', 'Failed to delete account. Please try again.');
            }
          },
        },
      ]
    );
  };
  return (
    <View style={Styles.container}>
      <StatusBar barStyle={'dark-content'} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            paddingTop: 30,
            marginLeft: 16,
          }}
        >
          <Text
            style={{
              fontSize: 22,
              fontFamily: Font.Bold,
              color: Colors.BLACK,
            }}
          >
            Profile
          </Text>
        </View>
        <View
          style={{
            borderRadius: 8,
            backgroundColor: 'white',
            marginHorizontal: 15,
            alignItems: 'center',
            paddingVertical: 10,
            marginTop: 20,
          }}
        >
          <View
            style={{ borderRadius: 100, borderColor: Colors.PRIMARY, borderWidth: 2, padding: 5 }}
          >
            {/* <TouchableOpacity
              style={{
                position: 'absolute',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 5,
                borderRadius: 50,
                alignSelf: 'flex-end',
                zIndex: 100,
                backgroundColor: Colors.PRIMARY,
                borderColor: Colors.WHITE,
                borderWidth: 2,
              }}
            >
              <Image
                source={Images.cameraIcon}
                style={{
                  width: 20,
                  left: 1,
                  height: 20,
                }}
              />
            </TouchableOpacity> */}
            {/* <Avatar
              image={{
                uri: 'https://cc-prod.scene7.com/is/image/CCProdAuthor/portrait-photography_P6b_379x392?$pjpeg$&jpegSize=100&wid=378',
              }}
              size={100}
            /> */}
            <Avatar image={Images.boyImage} size={50} style={{ backgroundColor: Colors.WHITE }} />
          </View>
          <Text
            style={{
              fontSize: 18,
              fontFamily: Font.Bold,
              color: Colors.BLACK,
            }}
          >
            {user?.user?.name}
          </Text>
          <Text
            style={{
              fontSize: 14,
              fontFamily: Font.Regular,
              color: Colors.BLACK,
              opacity: 0.5,
            }}
          >
            {user?.user?.phone}
          </Text>
        </View>
        <View
          style={{
            borderRadius: 8,
            backgroundColor: 'white',
            marginVertical: 10,
            marginHorizontal: 15,
          }}
        >
          {/* <HorizontalTab
            name={'Personal Details'}
            icon={Images.homeActive}
            onPress={() => {
              navigation.navigate('Login');
            }}
          /> */}
          <HorizontalTab
            name={'Language'}
            icon={Images.language}
            value={'English'}
            actionIcon={'lang'}
            onPress={() => console.log('Change Language Press')}
          />
          {/* <HorizontalTab
            name={'Change Password'}
            icon={Images.padlock}
            actionIcon={''}
            onPress={() => {
              navigation.navigate('ChangePin');
            }}
          /> */}
           <HorizontalTab
            name={'Help $ Support'}
            icon={Images.profileInactive}
            actionIcon={''}
            onPress={() =>
              navigation.navigate('WebView', { webUrl: 'https://www.ezezugndelivery.et/support' })
            }
          />
          <HorizontalTab
            name={'Terms and Conditions'}
            icon={Images.terms}
            actionIcon={''}
            onPress={() =>
              navigation.navigate('WebView', { webUrl: 'https://www.ezezugndelivery.et/privacy' })
            }
          />
          <HorizontalTab
            name={'Privacy Policy'}
            icon={Images.privacy}
            actionIcon={''}
            onPress={() =>
              navigation.navigate('WebView', { webUrl: 'https://www.ezezugndelivery.et/privacy' })
            }
          />
          <HorizontalTab
            name={'About Us'}
            icon={Images.about}
            actionIcon={''}
            onPress={() =>
              navigation.navigate('WebView', { webUrl: 'https://www.ezezugndelivery.et/about-us' })
            }
          />
          {/* <HorizontalTab
            name={'Add Location'}
            icon={Images.about}
            actionIcon={''}
            onPress={() => navigation.navigate('AddLocation')}
          /> */}
          
          {user && (  
             <>
             <HorizontalTab
               name={'Logout'}
               icon={Images.logout}
               onPress={() => {
                 setUser(undefined);
                 logout();
               }}
             />
             {/* <HorizontalTab
               name={'Delete Account'}
               icon={Images.delete}
               onPress={handleDeleteAccount}
             /> */}
           </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
export default Profile;
