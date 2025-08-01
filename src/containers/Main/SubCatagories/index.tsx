import {
  View,
  StatusBar,
  FlatList,
  Platform,
  Text,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Colors from '../../../style/Colors';
import GoBack from '../../../components/GoBack';
import SubCatagoryItem from '../../../components/SubCatagoryItem';
import Images from '../../../assets';
import Font from '../../../assets/fonts/Typography';
import Button from '../../../components/Button';
import { SpecialOffersComponent } from '../../../components/CategoriesComponent';
import ProductComponent from '../../../components/ProductComponent';

import { useRequest } from '../../../hooks/useRequest';
import { fetchFoodByID$ } from '../../../api/FetchFoodBasedOnCategory';
import { fetchAllRestaurants$ } from '../../../api/Restaurants';

const SubCatagories = ({ navigation, route }) => {
  const { item } = route.params;
  const fetchFoodPaginate = useRequest();
  console.log('select product here ', item);
  const [isCartActive, setCartActive] = useState(false);
  const [allFetchFood, setAllFetchFood] = useState([]);

  const [allRestaurants, setAllRestaurants] = useState([]);
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  const fetchRestaurantReq = useRequest();

  const fetchFoodCategory = () => {
    fetchFoodPaginate.doRequest(fetchFoodByID$(item?._id));
  };

  useEffect(() => {
    let subscribe = true;
    if (subscribe && fetchFoodPaginate.isSuccess) {
      console.log('Fetch Food Response', JSON.stringify(fetchFoodPaginate.response));
      setAllFetchFood(fetchFoodPaginate.response);
    }
    return () => {
      subscribe = false;
    };
  }, [fetchFoodPaginate.isSuccess]);

  useEffect(() => {
    let subscribe = true;
    if (subscribe && fetchRestaurantReq.isSuccess) {
      // console.log('Product Response', JSON.stringify(fetchRestaurantReq.response.docs))
      if (fetchRestaurantReq.response) {
        setAllRestaurants([]);
        setAllRestaurants(fetchRestaurantReq.response);
      }
    }

    return () => {
      subscribe = false;
    };
  }, [fetchRestaurantReq.isSuccess]);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = () => {
    fetchRestaurantReq.doRequest(fetchAllRestaurants$('main'));
  };

  useEffect(() => {
    fetchFoodCategory();
  }, [isCartActive]);

  return (
    <View
      style={{
        backgroundColor: Colors.WHITE,
        paddingHorizontal: 16,
        flex: 1,
        paddingTop: Platform.OS === 'ios' ? 50 : 0,
      }}
    >
      <StatusBar backgroundColor={Colors.WHITE} barStyle={'dark-content'} />
      <GoBack title={item?.name} />
      <View style={Styles.actionContainer}>
        <TouchableOpacity
          onPress={() => {
            setCartActive(false);
          }}
          style={[
            Styles.action,
            {
              backgroundColor: !isCartActive ? Colors.WHITE : '#eee',
            },
          ]}
        >
          <Text style={Styles.actionTxt}>Food</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setCartActive(true);
          }}
          style={[
            Styles.action,
            {
              backgroundColor: isCartActive ? Colors.WHITE : '#eee',
            },
          ]}
        >
          <Text style={Styles.actionTxt}>Restaurant</Text>
        </TouchableOpacity>
      </View>
      <View style={{ marginTop: 20, flex: 1 }}>
        {!isCartActive ? (
          fetchFoodPaginate.isLoading ? (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: Dimensions.get('screen').height / 3,
              }}
            >
              <ActivityIndicator size={'large'} color={Colors.PRIMARY} />
            </View>
          ) : (
            <FlatList
              data={allFetchFood}
              numColumns={2}
              renderItem={({ item: specialOffer }) => (
                <SpecialOffersComponent
                  isFromHomePage={false}
                  imageSize={Dimensions.get('screen').width / 2.2}
                  imageSource={specialOffer}
                  selectedQuantity={selectedQuantity}
                  setSelectedQuantity={setSelectedQuantity}
                  onPress={(quantity) =>
                    navigation.navigate('OrderConfirm', {
                      selectedVarients: specialOffer,
                      orderItems: specialOffer,
                      quantitys: quantity,
                      isSpecialOrder: false,
                      location: specialOffer?.restaurant_id?.location?.coordinates,
                      isMultiple: false,
                    })
                  }
                  navigation={navigation}
                  item={specialOffer}
                />
              )}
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
          )
        ) : fetchRestaurantReq.isLoading ? (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: Dimensions.get('screen').height / 3,
            }}
          >
            <ActivityIndicator size={'large'} color={Colors.PRIMARY} />
          </View>
        ) : (
          <View style={{ flex: 1 }}>
            <FlatList
              data={allRestaurants}
              contentContainerStyle={{ marginLeft: 16 }}
              scrollEnabled={true}
              numColumns={2}
              renderItem={({ item, index }) => {
                return (
                  <ProductComponent
                    item={item}
                    imageSource={Images.blackShoes}
                    onPressWishList={() => navigation.navigate('products', { item: item })}
                    navigation={navigation}
                  />
                );
              }}
              ListEmptyComponent={() => (
                <View
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: Dimensions.get('screen').height / 3,
                  }}
                >
                  <Text style={{ color: Colors.BLACK, fontSize: 25 }}>
                    No Data found ! Please Try Again
                  </Text>
                </View>
              )}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default SubCatagories;

const Styles = StyleSheet.create({
  actionContainer: {
    backgroundColor: '#eee',
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 5,
    borderRadius: 10,
    width: Dimensions.get('screen').width / 1.07,
  },
  btnCon: {
    justifyContent: 'flex-end',
    marginBottom: 20,
    position: 'absolute',
    bottom: 0,
    width: Dimensions.get('screen').width - 20,
    alignSelf: 'center',
  },
  action: {
    paddingVertical: 10,
    borderRadius: 10,
    color: Colors.BLACK,
    width: Dimensions.get('screen').width / 2.2,
  },
  actionTxt: { fontFamily: Font.Regular, fontSize: 16, textAlign: 'center', color: Colors.BLACK },
});
