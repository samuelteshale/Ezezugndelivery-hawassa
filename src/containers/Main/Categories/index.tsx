import React, { useEffect, useState } from 'react';
import { View, Platform, Text, FlatList, StyleSheet, StatusBar, Dimensions } from 'react-native';
import Colors from '../../../style/Colors';
import CatagoryItem from '../../../components/CatagoryItem';
import Font from '../../../assets/fonts/Typography';
import Images from '../../../assets';

import { useRequest } from '../../../hooks/useRequest';
//api
import { fetchCategoryPaginate$ } from '../../../api/Categories/paginateCategories';
import LoadingComponent from '../../../components/LoadingComponent';

const Catagories = ({ navigation }) => {
  const fetchCategoriesReq = useRequest();
  const [allCategories, setAllCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    let subscribe = true;
    if (subscribe && fetchCategoriesReq.isSuccess) {
      console.log('Fetch Categories Response', JSON.stringify(fetchCategoriesReq.response));
      setAllCategories(fetchCategoriesReq.response.docs);
    }
    return () => {
      subscribe = false;
    };
  }, [fetchCategoriesReq.isSuccess]);

  const fetchCategories = () => {
    fetchCategoriesReq.doRequest(fetchCategoryPaginate$('main'));
  };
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

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.WHITE} barStyle={'dark-content'} />
      <Text style={styles.heading}>Shops</Text>
      {fetchCategoriesReq.isLoading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoadingComponent height={100} />
        </View>
      ) : (
        <View style={styles.listContainer}>
          <FlatList
            data={allCategories}
            numColumns={2}
            renderItem={({ item }) => (
              <CatagoryItem
                color={'#d63232'}
                image={{ uri: item?.icon }}
                name={item.categoryname}
                onPress={() => {
                  navigation.navigate('SubCatagories', { item });
                }}
              />
            )}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.WHITE,
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 10,
  },
  heading: {
    fontSize: 20,
    fontFamily: Font.Bold,
    color: Colors.BLACK,
  },
  listContainer: {
    marginTop: 30,
  },
});

export default Catagories;
