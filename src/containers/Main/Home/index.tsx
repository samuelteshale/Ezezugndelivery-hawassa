import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import PromotionCard from '../../../components/PromotionCard';
import CategoriesComponent, {
  SpecialOffersComponent,
} from '../../../components/CategoriesComponent';
import ProductComponent from '../../../components/ProductComponent';
import TopProductComponent from '../../../components/TopBrand';
import Images from '../../../assets';
import style from './style';
import Colors from '../../../style/Colors';
import { Avatar } from '@react-native-material/core';
import Font from '../../../assets/fonts/Typography';
import { useRequest } from '../../../hooks/useRequest';
import { ExpandingDot } from 'react-native-animated-pagination-dots';

//api
import { fetchProductPaginate$ } from '../../../api/Product/fetchPaginateProduct';
import { fetchCategoryPaginate$ } from '../../../api/Categories/paginateCategories';
import { fetchBrandPaginate$ } from '../../../api/Brands/fetchBrands';
import { addWishList$ } from '../../../api/Wishlist/addwishlist';
import { removeWishList$ } from '../../../api/Wishlist/removewishlist';
import { fetchmyWishList$ } from '../../../api/Wishlist/fetchMywishlist';
import { getFlashSalesPaginate$ } from '../../../api/Product/fetchFlashSales';
import { fetchAllBanner$ } from '../../../api/Banner/fetchAllBanner';

//component
import LoadingComponent from '../../../components/LoadingComponent';
import { Rating } from 'react-native-ratings';

//bottom sheet
import RBSheet from 'react-native-raw-bottom-sheet';
import { fetchSpecialOrder$ } from '../../../api/SpecialOrder';
import { useFocusEffect } from '@react-navigation/native';
import { fetchAllRestaurants$ } from '../../../api/Restaurants';
import { useUserStore } from '../../../store/userStore';
const data = [{}, {}, {}, {}, {}, {}, {}, {}];

const bannerData = [
  {
    name: 'restaurant 1',
    bannerImage: Images.restaurant,
  },
  {
    name: 'restaurant 2',
    bannerImage: Images.restaurant2,
  },
  {
    name: 'restaurant 3',
    bannerImage: Images.restaurant3,
  },
  {
    name: 'restaurant 4',
    bannerImage: Images.restaurant2,
  },
  {
    name: 'restaurant 5',
    bannerImage: Images.restaurant,
  },
  {
    name: 'restaurant 6',
    bannerImage: Images.restaurant2,
  },
  {
    name: 'restaurant 7',
    bannerImage: Images.restaurant,
  },
];

const catagories = [
  {
    image: Images.dress,
    color: '#3d7475',
    name: "Women's",
  },
  {
    image: Images.shirt,
    color: '#d63232',
    name: "Men's",
  },
  {
    image: Images.glasses,
    color: '#d6a53b',
    name: 'Accessories',
  },
  {
    image: Images.shoe,
    color: '#da8343',
    name: 'Shoes',
  },
  {
    image: Images.dress,
    color: '#3d7475',
    name: "Women's",
  },
  {
    image: Images.shirt,
    color: '#d63232',
    name: "Men's",
  },
  {
    image: Images.glasses,
    color: '#d6a53b',
    name: 'Accessories',
  },
  {
    image: Images.shoe,
    color: '#da8343',
    name: 'Shoes',
  },
];

const HomePage = ({ navigation }: { navigation: any }) => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef(null);
  const [autoScrollInterval] = useState(3000);
  const fetchRestaurantReq = useRequest();
  const fetchCategoriesReq = useRequest();
  const fetchBrandsReq = useRequest();
  const fetchFlashSalesReq = useRequest();
  const fetchSpecialOrderReq = useRequest();
  const addWishListReq = useRequest();
  const fetchAllBannerReq = useRequest();
  const removeWishListReq = useRequest();
  const fetchMyWishListReq = useRequest();
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [allFlashProducts, setAllFlashProducts] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [allBrands, setAllBrands] = useState([]);
  const [allBanner, setAllBanner] = useState();

  const { user } = useUserStore();

  const [selectedSpecialOrder, setSelectedSpecialOrder] = useState();

  const [specialOrderCount, setSpecialOrderCount] = useState(1);

  const [specialOrderList, setAllSpecialOrderlist] = useState([]);

  const bottomSheetRef = useRef<RBSheet>(null);

  // useFocusEffect(() => {
  //   fetchProduct();
  //   fetchCategories();
  //   fetchBrands();
  //   fetchMyWishList();
  //   fetchFlashSalesProducts();
  //   fetchAllBanner();
  //   fetchSpecialOrder();
  // }, []);

  useEffect(() => {
    fetchRestaurants();
    fetchCategories();
    //fetchBrands();
    //fetchMyWishList();
    //fetchFlashSalesProducts();
    fetchAllBanner();
    fetchSpecialOrder();
  }, []);

  const fetchSpecialOrder = () => {
    fetchSpecialOrderReq.doRequest(fetchSpecialOrder$());
  };

  const fetchFlashSalesProducts = () => {
    fetchFlashSalesReq.doRequest(getFlashSalesPaginate$());
  };

  const fetchAllBanner = () => {
    fetchAllBannerReq.doRequest(fetchAllBanner$());
  };

  const fetchRestaurants = () => {
    fetchRestaurantReq.doRequest(fetchAllRestaurants$('main'));
  };

  const fetchMyWishList = () => {
    fetchMyWishListReq.doRequest(fetchmyWishList$('tytuf23232343rewertgdcdszawer'));
  };

  const fetchCategories = () => {
    fetchCategoriesReq.doRequest(fetchCategoryPaginate$('main'));
  };

  const fetchBrands = () => {
    fetchBrandsReq.doRequest(fetchBrandPaginate$(1, 100));
  };

  const openBottomSheet = (item: any) => {
    setSelectedSpecialOrder(item);
    bottomSheetRef.current?.open();
  };

  useEffect(() => {
    let subscribe = true;
    if (subscribe && fetchSpecialOrderReq.isSuccess) {
      console.log(
        'Special Order Response',
        JSON.stringify(fetchSpecialOrderReq.response?.specialOffers),
      );
      setAllSpecialOrderlist(fetchSpecialOrderReq.response?.specialOffers);
    }
    return () => {
      subscribe = false;
    };
  }, [fetchSpecialOrderReq.isSuccess]);

  useEffect(() => {
    let mounte = true;
    if (mounte && fetchAllBannerReq.isSuccess) {
      console.log('Banner Response', JSON.stringify(fetchAllBannerReq.response));
      setAllBanner(fetchAllBannerReq?.response?.banners);
      //  setAllBanner()
    }
    return () => {
      mounte = false;
    };
  }, [fetchAllBannerReq.isSuccess]);

  useEffect(() => {
    let subscribe = true;
    if (subscribe && fetchBrandsReq.isSuccess) {
      //console.log('Brand Response', fetchBrandsReq.response.docs)
      setAllBrands(fetchBrandsReq.response.docs);
    }
    return () => {
      subscribe = false;
    };
  }, [fetchBrandsReq.isSuccess]);

  useEffect(() => {
    let subscribe = true;
    if (subscribe && fetchMyWishListReq.isSuccess) {
      // console.log('Fetch My Wish List Response', fetchMyWishListReq.response);
    }
    return () => {
      subscribe = false;
    };
  }, [fetchMyWishListReq.isSuccess]);

  useEffect(() => {
    let subscribe = true;
    if (subscribe && fetchFlashSalesReq.isSuccess) {
      //console.log('Fetch Flash List Response', JSON.stringify(fetchFlashSalesReq.response));
      //setAllFlashProducts(fetchFlashSalesReq?.response?.docs[0]?.products);
    }
    return () => {
      subscribe = false;
    };
  }, [fetchFlashSalesReq.isSuccess]);

  useEffect(() => {
    let subscribe = true;
    if (subscribe && fetchRestaurantReq.isSuccess) {
      console.log('Restaurant Response', JSON.stringify(fetchRestaurantReq.response));
      setAllRestaurants(fetchRestaurantReq.response);
    }

    return () => {
      subscribe = false;
    };
  }, [fetchRestaurantReq.isSuccess]);

  const onPressWishList = (productId: string) => {
    console.log('Product Id', productId);
    addWishListReq.doRequest(
      addWishList$({ productID: productId }, 'wswswsededrfrftgtgyhyujujikolpl'),
    );
  };

  useEffect(() => {
    let subscribe = true;
    if (subscribe && addWishListReq.isSuccess) {
      //console.log('Add wish List response', addWishListReq.response)
    }
    return () => {
      subscribe = false;
    };
  }, [addWishListReq.isSuccess]);

  useEffect(() => {
    let subscribe = true;
    if (subscribe && fetchCategoriesReq.isSuccess) {
      console.log('Fetch Categories Response', JSON.stringify(fetchCategoriesReq.response));
      setAllCategories(fetchCategoriesReq.response?.categories);
    }
    return () => {
      subscribe = false;
    };
  }, [fetchCategoriesReq.isSuccess]);

  useEffect(() => {
    const startAutoScroll = () => {
      timerRef.current = setInterval(() => {
        if (allBanner?.length > 0 && flatListRef.current) {
          const nextIndex = (currentIndex + 1) % allBanner.length;
          flatListRef.current.scrollToIndex({
            animated: true,
            index: nextIndex,
          });
          setCurrentIndex(nextIndex);
        }
      }, autoScrollInterval);
    };

    startAutoScroll();

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [currentIndex, allBanner, autoScrollInterval]);

  return (
    <View style={style.container}>
      <StatusBar backgroundColor={Colors.WHITE} barStyle={'dark-content'} />
      <View
        style={{
          marginVertical: 10,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View
            style={{ borderRadius: 100, borderColor: Colors.PRIMARY, borderWidth: 2, padding: 5 }}
          >
            <Avatar image={Images.boyImage} size={35} style={{ backgroundColor: Colors.WHITE }} />
          </View>
          <Text style={{ color: Colors.BLACK, fontFamily: Font.Bold, fontSize: 18, marginLeft: 5 }}>
            {user?.user?.name || 'Guest'}
          </Text>
        </View>
        <TouchableOpacity>
          <Image source={Images.notification} style={{ height: 20, width: 20 }} />
        </TouchableOpacity>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {fetchAllBannerReq.isLoading ? (
          <View style={{ height: 200 }}>
            <LoadingComponent height={200} />
          </View>
        ) : (
          <View>
            <View style={{ marginTop: 10, marginBottom: 10, alignSelf: 'center', flex: 1 }}>
              <FlatList
                ref={flatListRef}
                horizontal
                data={allBanner}
                pagingEnabled
                contentContainerStyle={{ alignItems: 'center' }}
                showsHorizontalScrollIndicator={false}
                onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
                  useNativeDriver: false,
                })}
                onMomentumScrollEnd={(event) => {
                  const newIndex = Math.floor(
                    Math.floor(event.nativeEvent.contentOffset.x) /
                      Math.floor(event.nativeEvent.layoutMeasurement.width),
                  );
                  setCurrentIndex(newIndex);
                }}
                getItemLayout={(data, index) => ({
                  length: Dimensions.get('window').width,
                  offset: Dimensions.get('window').width * index,
                  index,
                })}
                renderItem={({ item, index }) => <PromotionCard imageSource={item?.banner} />}
              />
            </View>
            <ExpandingDot
              data={data}
              expandingDotWidth={30}
              scrollX={scrollX}
              inActiveDotOpacity={0.3}
              dotStyle={{
                width: 10,
                height: 10,
                borderRadius: 5,
                marginHorizontal: 5,
              }}
              activeDotColor={Colors.SECONDARY}
              containerStyle={{
                bottom: -10,
                alignSelf: 'flex-start',
                left: 5,
              }}
            />
          </View>
        )}
        <View style={{ marginTop: 30 }} />
        <View style={style.shopbycategoriesView}>
          <Text style={style.shopbycategoriesLabel}>Category By Food</Text>
          {fetchCategoriesReq.isLoading ? (
            <LoadingComponent height={100} />
          ) : (
            <FlatList
              data={allCategories}
              showsHorizontalScrollIndicator={false}
              horizontal
              renderItem={({ item }) => {
                return (
                  <CategoriesComponent
                    imageSource={item?.cover}
                    name={item?.name}
                    onPress={() => {
                      navigation.navigate('SubCatagories', { item: item });
                    }}
                  />
                );
              }}
            />
          )}
        </View>
        <View style={[style.shopbycategoriesView, { marginTop: 20 }]}>
          <Text style={style.shopbycategoriesLabel}>Special Offers</Text>
          {fetchCategoriesReq.isLoading ? (
            <LoadingComponent height={100} />
          ) : (
            <FlatList
              data={specialOrderList}
              showsHorizontalScrollIndicator={false}
              horizontal
              renderItem={({ item }) => {
                return (
                  <SpecialOffersComponent
                    isFromHomePage={true}
                    imageSource={item?.item_id?.cover}
                    name={item?.item_id?.name}
                    onPress={() => openBottomSheet(item)}
                    price={item?.item_id?.price}
                    mainPrice={item?.price}
                    discount={item?.discount}
                    item={item}
                  />
                );
              }}
            />
          )}
        </View>
        <View style={[style.newArrivalView, { marginVertical: 20 }]}>
          <Text style={style.shopbycategoriesLabel}>All Restaurant</Text>
          {fetchRestaurantReq.isLoading ? (
            <View style={{ flex: 1 }}>
              <LoadingComponent height={100} />
            </View>
          ) : (
            <FlatList
              data={allRestaurants}
              contentContainerStyle={{ marginLeft: 16 }}
              scrollEnabled={false}
              numColumns={2}
              renderItem={({ item, index }) => {
                return (
                  <ProductComponent
                    item={item}
                    imageSource={Images.blackShoes}
                    onPressWishList={onPressWishList}
                    navigation={navigation}
                  />
                );
              }}
            />
          )}
        </View>

        <RBSheet
          ref={bottomSheetRef}
          height={Dimensions.get('screen').height / 2}
          openDuration={250}
          customStyles={{
            container: {
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: 16,
            },
          }}
        >
          <ScrollView>
            <View>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 16 }}>
                <Image
                  source={{ uri: selectedSpecialOrder?.item_id?.cover }} // Replace with your item image
                  style={{ width: 100, height: 100, borderRadius: 8 }}
                />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 20, fontFamily: Font.Bold, color: Colors.BLACK }}>
                    {selectedSpecialOrder?.item_id?.name}{' '}
                  </Text>
                  <Text style={{ color: Colors.SECONDARY }}>
                    {selectedSpecialOrder?.description}
                  </Text>
                  <Rating
                    readonly
                    startingValue={0}
                    imageSize={20}
                    style={{ alignSelf: 'flex-start', marginVertical: 8 }}
                  />
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: Font.Bold, color: Colors.BLACK }}>
                      {selectedSpecialOrder?.price} Birr
                    </Text>
                    <Text
                      style={{ fontSize: 16, color: '#9a9a9a', textDecorationLine: 'line-through' }}
                    >
                      {selectedSpecialOrder?.item_id?.price} Birr
                    </Text>
                  </View>
                </View>
                {/* <View
                  style={{
                    backgroundColor: '#ef4444',
                    paddingHorizontal: 12,
                    paddingVertical: 4,
                    borderRadius: 16,
                  }}
                >
                  <Text style={{ color: Colors.WHITE }}>Fasting</Text>
                </View> */}
              </View>

              <View style={{ marginTop: 24 }}>
                <Text style={{ fontSize: 18, fontFamily: Font.Bold, color: Colors.BLACK }}>
                  Description
                </Text>
                <Text style={{ marginTop: 8, color: '#666' }}>
                  {selectedSpecialOrder?.description}
                </Text>
              </View>

              <View style={{ marginTop: 24 }}>
                <Text style={{ fontSize: 18, fontFamily: Font.Bold, color: Colors.BLACK }}>
                  Quantity
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 16,
                    marginTop: 8,
                  }}
                >
                  <TouchableOpacity
                    style={{
                      borderWidth: 1,
                      borderColor: '#ddd',
                      padding: 8,
                      borderRadius: 8,
                    }}
                    onPress={() => {
                      setSpecialOrderCount(specialOrderCount > 1 ? specialOrderCount - 1 : 0);
                    }}
                  >
                    <Text style={{ fontSize: 20, color: Colors.BLACK }}>-</Text>
                  </TouchableOpacity>
                  <Text style={{ fontSize: 18, fontFamily: Font.Bold, color: Colors.BLACK }}>
                    {specialOrderCount}
                  </Text>
                  <TouchableOpacity
                    style={{
                      backgroundColor: '#ef4444',
                      padding: 8,
                      borderRadius: 8,
                    }}
                    onPress={() => {
                      setSpecialOrderCount(specialOrderCount + 1);
                    }}
                  >
                    <Text style={{ fontSize: 20, color: Colors.WHITE }}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={{ marginTop: 24 }}>
                <Text style={{ fontSize: 16, color: '#666' }}>
                  Total Amount:{' '}
                  <Text style={{ color: '#ef4444' }}>
                    {specialOrderCount * selectedSpecialOrder?.price} Br
                  </Text>
                </Text>
              </View>

              <TouchableOpacity
                disabled={specialOrderCount === 0}
                onPress={() => {
                  bottomSheetRef.current?.close();
                  navigation.navigate('OrderConfirm', {
                    orderItems: selectedSpecialOrder,
                    selectedVarients: selectedSpecialOrder, // Pass first item for backward compatibility
                    //restaurantDetail?.restaurant?.location?.coordinates,
                    type: 'single',
                    location: selectedSpecialOrder?.restaurant_id?.location?.coordinates,
                    quantitys: specialOrderCount,
                    total: specialOrderCount * selectedSpecialOrder?.price,
                    isSpecialOrder: true, // Pass quantity for single item case
                  });
                }}
                style={{
                  backgroundColor: specialOrderCount === 0 ? '#ddd' : '#ef4444',
                  padding: 16,
                  borderRadius: 8,
                  alignItems: 'center',
                  marginTop: 40,
                }}
              >
                <Text style={{ color: Colors.WHITE, fontSize: 18, fontFamily: Font.Bold }}>
                  Order Now
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </RBSheet>
      </ScrollView>
    </View>
  );
};

const SearchComponent: React.FC = () => {
  return (
    <View style={style.searchContainer}>
      <Image source={Images.searchIcon} style={style.searchIconStyle} />
      <TextInput
        placeholder="Search for Products..."
        placeholderTextColor={'#9a9a9a'}
        style={style.searchTextInputContainer}
      />
    </View>
  );
};

export default HomePage;
