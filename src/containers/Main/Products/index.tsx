import {
  View,
  Text,
  StatusBar,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Colors from '../../../style/Colors';
import GoBack from '../../../components/GoBack';
import ProductComponent from '../../../components/ProductComponent';
import Images from '../../../assets';
import Font from '../../../assets/fonts/Typography';

//user hook
import { useRequest } from '../../../hooks/useRequest';

//api
import { fetchProductPaginate$ } from '../../../api/Product/fetchPaginateProduct';
import { fetchSingleCategory$ } from '../../../api/Categories/getSingleCategories';
import LoadingComponent from '../../../components/LoadingComponent';

const Products = ({ navigation, route }) => {
  const { item } = route.params;
  //console.log('Selected Subcategories ID', item);
  const fetchMannerReq = useRequest();
  const fetchProductPaginate = useRequest();
  const [selectManner, setSelectManner] = useState();

  useEffect(() => {
    fetchManner();
  }, []);

  const fetchManner = () => {
    fetchMannerReq.doRequest(fetchSingleCategory$(item?.subcategoryid));
  };

  useEffect(() => {
    let subscribe = true;
    if (subscribe && fetchMannerReq.isSuccess) {
      console.log('Fetch Manner ID response', JSON.stringify(fetchMannerReq.response));
    }
    return () => {
      subscribe = false;
    };
  }, [fetchMannerReq.isSuccess]);

  const foodTypes = [
    { name: 'Fruits' },
    { name: 'Vegetables' },
    { name: 'Meat' },
    { name: 'Dairy' },
    { name: 'Grains' },
    { name: 'Others' },
  ];

  const [selectedFilter, setSelectedFilter] = useState(foodTypes[0].name);

  const renderSubcategoryItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => setSelectedFilter(item.name)}
      style={[
        styles.subcategoryItem,
        { backgroundColor: selectedFilter === item.name ? Colors.PRIMARY : Colors.WHITE },
      ]}
    >
      <Text
        style={[
          styles.subcategoryText,
          { color: selectedFilter === item.name ? Colors.WHITE : Colors.BLACK },
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={'#f9f9f9'} barStyle={'dark-content'} />
      <View style={styles.header}>
        <GoBack title={item.name} />
      </View>
      <View style={styles.subcategoryContainer}>
        {fetchMannerReq.isLoading ? (
          <LoadingComponent height={50} />
        ) : (
          <FlatList
            data={foodTypes}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={renderSubcategoryItem}
            keyExtractor={(item, index) => index.toString()}
          />
        )}
      </View>
      <View style={styles.productsContainer}>
        <FlatList
          data={[1, 2, 3, 4, 5, 6, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8]}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          renderItem={() => <ProductComponent imageSource={Images.shoe} navigation={navigation} />}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9f9f9',
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 40 : 0,
  },
  header: {
    paddingHorizontal: 16,
  },
  subcategoryContainer: {
    marginVertical: 15,
    paddingLeft: 16,
  },
  subcategoryItem: {
    borderRadius: 10,
    width: 80,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#ddd',
    borderWidth: 1,
    marginRight: 10,
  },
  subcategoryText: {
    fontFamily: Font.Regular,
    fontSize: 16,
  },
  productsContainer: {
    paddingHorizontal: 16,
    marginTop: 10,
    flex: 1,
  },
});

export default Products;
