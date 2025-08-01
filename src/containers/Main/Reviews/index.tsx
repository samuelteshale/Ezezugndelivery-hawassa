import { View, FlatList, StatusBar, Platform } from 'react-native';
import React from 'react';
import Colors from '../../../style/Colors';
import RatingItem from '../../../components/RatingItem';
import GoBack from '../../../components/GoBack';
const Reviews = () => {
  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 16,
        backgroundColor: Colors.WHITE,
        paddingTop: Platform.OS === 'ios' ? 50 : 10,
      }}
    >
      <StatusBar backgroundColor={Colors.WHITE} barStyle={'dark-content'} />
      <GoBack title="Reviews" />
      <View style={{ marginTop: 20 }}>
        <FlatList
          data={[1, 2, 3, 4, 5]}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={() => <RatingItem />}
        />
      </View>
    </View>
  );
};

export default Reviews;
