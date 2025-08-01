// /* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  Platform,
  StatusBar,
  PermissionsAndroid,
  Alert,
  Image,
  Dimensions,
  ActivityIndicatorBase,
  Modal,
  TextInput,
  TouchableWithoutFeedback,
} from 'react-native';
// import * as yup from 'yup';
import React, { useState, useEffect } from 'react';
import Colors from '../../../style/Colors';
import Font from '../../../assets/fonts/Typography';
import { PERMISSIONS, request } from 'react-native-permissions';
// import MapView, { PROVIDER_GOOGLE, Callout, Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { useRequest } from '../../../hooks/useRequest';
import Geolocation from 'react-native-geolocation-service';
// import { useTranslationStore } from '@/stores/translatonStore';
// import { useUserStore } from '@/stores/userStore';
import GoBack from '../../../components/GoBack';
import Images from '../../../assets';
import { Notifier, Easing, NotifierComponents } from 'react-native-notifier';
import CustomAlert from '../../../components/CustomAlert';
import Button from '../../../components/Button';

//api
import { addAddress$ } from '../../../api/Address/addAddress';
const AddLocation = ({ navigation }) => {
  const locationReq = useRequest();
  const addLocationReq = useRequest();
  const [userDetail, setUserDetail] = useState({
    latitude: '',
    longitude: '',
    address: '',
  });
  const [modalVisible, setModalVisible] = useState(false);
  const [region, setRegion] = useState({
    latitude: 9.004744624210502,
    longitude: 38.77177521586418,
    latitudeDelta: 0.04864195044303443,
    longitudeDelta: 0.040142817690068,
  });
  const [location, setLocation] = useState({ latitude: '', longitude: '' });
  const [focus, setFocus] = useState(false);

  const addUserLocation = () => {
    const data = {
      customerID: '65e96f27fed7b9a462de6508',
      name: 'lem hotel',
      location: {
        type: 'Point',
        coordinates: [region?.latitude, region.longitude],
      },
    };

    addLocationReq.doRequest(addAddress$(data));
  };

  useEffect(() => {
    let subscribe = true;
    if (subscribe && addLocationReq.isSuccess) {
      console.log('user add location response', addLocationReq.response);
      setModalVisible(false), navigation.goBack();
    }
    return () => {
      subscribe = false;
    };
  }, [addLocationReq.isSuccess]);

  useEffect(
    () =>
      Geolocation.getCurrentPosition((position) => {
        setRegion({
          latitude: position?.coords?.latitude,
          longitude: position?.coords?.longitude,
          latitudeDelta: 0.0996419504430344,
          longitudeDelta: 0.090142817690068,
        });
      }),
    [focus],
  );

  const local = '';
  const getLocation = () => {
    Geolocation.getCurrentPosition((position) => {
      setUserDetail((prevState) => ({
        ...prevState,
        latitude: Number(position?.coords?.latitude),
        longitude: Number(position?.coords?.longitude),
      }));
      setRegion({
        latitude: position?.coords?.latitude,
        longitude: position?.coords?.longitude,
        latitudeDelta: 0.0996419504430344,
        longitudeDelta: 0.090142817690068,
      });
    });
  };

  useEffect(() => {
    let mounted = true;
    if (mounted) {
      const helperText = 'Please grant location permission to set Station Location';
      (async () => {
        let granted;
        if (Platform.OS === 'android') {
          granted = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
        } else {
          granted = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        }

        if (!granted) {
          Alert.alert('Enable Location', helperText, [
            {
              text: 'Cancel',
              onPress: () => {
                navigation.navigate('Profile');
              },
            },
            {
              text: 'Ok',
              onPress: async () => {
                const request = await PermissionsAndroid.request(
                  PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                );
                if (request !== PermissionsAndroid.RESULTS.GRANTED) {
                  navigation.navigate('Profile');
                }
              },
            },
          ]);
        } else {
          getLocation();
        }
      })();
    }

    return () => {
      mounted = false;
    };
  }, []);

  const closeModal = () => {
    setModalVisible(false);
  };

  useEffect(() => {
    let subscribe = true;

    if (locationReq.isSuccess && subscribe) {
      //set event data here
      if (locationReq?.response?._id) {
        Notifier.showNotification({
          title: 'Success',
          description: 'Set Location Successfuly ',
          Component: CustomAlert,
          duration: 4000,
          componentProps: {
            alertType: 'success',
            backgroundColor: Colors.success,
          },
          success: true,
        });
        setTimeout(() => {
          navigation.goBack();
        }, 500);
      }
    }
    return () => {
      subscribe = false;
    };
  }, [locationReq.isSuccess]);

  const doAddLocation = async () => {
    // if (isFormValid) {
    console.log('map api response', location);
    getLocation();
    const data = {
      lat: location.latitude !== '' ? location?.latitude : region?.latitude,
      long: location.longitude !== '' ? location?.longitude : region?.longitude,
    };
    setModalVisible(true);
    if (data) {
      // locationReq.doRequest(UploadDescription(user?.idToken, data, "location"));
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        Paddingtop: StatusBar.currentHeight + 5,
      }}
    >
      <View
        style={{
          paddingHorizontal: 16,
          position: Platform.OS === 'ios' ? 'absolute' : 'relative',
          zIndex: 9,
          top: Platform.OS === 'ios' ? 40 : 0,
        }}
      >
        <GoBack title={'Add Location'} />
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
        }}
      >
        <StatusBar barStyle={'dark-content'} />
        <View style={{ flex: 1, alignSelf: 'center', justifyContent: 'center' }}>
          <Modal visible={modalVisible} transparent onRequestClose={closeModal}>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.modalContainer}>
              <TouchableWithoutFeedback style={styles.locationInputContainer}>
                <View style={styles.locationInputContainer}>
                  <Text style={styles.enterlocationNameLabel}>Enter Location Name</Text>
                  <TextInput style={styles.textInputContainer} />
                  <Button
                    title={'Add'}
                    loading={addLocationReq.isLoading}
                    disabled={addLocationReq.isLoading}
                    onPress={() => {
                      addUserLocation();
                    }}
                    // onPress={() => { setModalVisible(false), navigation.goBack() }}
                  />
                </View>
              </TouchableWithoutFeedback>
            </TouchableOpacity>
          </Modal>

          {!modalVisible ? (
            <View style={styles.btnCon}>
              <TouchableOpacity
                onPress={() => {
                  doAddLocation();
                }}
                style={{
                  backgroundColor: Colors.WHITE,
                  width: '48%',
                  borderWidth: 1,
                  borderColor: Colors.PRIMARY,
                  borderRadius: 10,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                disabled={locationReq.isLoading}
              >
                {locationReq.isLoading && (
                  <ActivityIndicator style={{ marginLeft: 20, marginRight: 20 }} color={'#fff'} />
                )}
                <Text style={[styles.addUserLabel, { color: Colors.PRIMARY }]}>
                  {'My Location'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  backgroundColor: Colors.PRIMARY,
                  width: '48%',
                  borderRadius: 10,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    doAddLocation();
                  }}
                  style={styles.addUserBtn}
                  disabled={locationReq.isLoading}
                >
                  {locationReq.isLoading && (
                    <ActivityIndicator style={{ marginLeft: 20, marginRight: 20 }} color={'#fff'} />
                  )}
                  <Text style={styles.addUserLabel}>{'Select'}</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    color: 'black',
    fontFamily: Font.Regular,
    marginBottom: 10,
    fontSize: 16,
  },
  addUserBtn: {
    paddingHorizontal: 20,
    color: 'black',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 2,
    width: '90%',
  },
  btnCon: {
    flexDirection: 'row',
    marginHorizontal: 15,
    marginVertical: 8,
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  addUserLabel: {
    color: 'white',
    fontFamily: Font.MEDIUM,
    fontSize: 15,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  modalContainer: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 120,
    borderRadius: 10,
  },
  locationInputContainer: {
    backgroundColor: Colors.WHITE,
    width: '90%',
    height: 200,
    borderRadius: 20,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  textInputContainer: {
    borderWidth: 1,
    padding: 10,
    borderColor: Colors.GRAY_LIGHT,
    color: Colors.BLACK,
    fontFamily: Font.Regular,
    borderRadius: 10,
    marginVertical: 10,
    marginBottom: 40,
  },
  enterlocationNameLabel: {
    color: Colors.BLACK,
    fontFamily: Font.Regular,
    fontSize: 15,
    marginBottom: 3,
  },
});

export default AddLocation;
