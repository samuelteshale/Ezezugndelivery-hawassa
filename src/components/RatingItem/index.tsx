import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import Colors from '../../style/Colors';
import { Avatar } from '@react-native-material/core';
import { Rating } from 'react-native-ratings';
import Font from '../../assets/fonts/Typography';
import moment from 'moment';
import Images from '../../assets';

const RatingItem = (item: any) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  const renderRatingText = () => {
    if (isExpanded) {
      return 'This is a good product';
    } else {
      return 'This is a good product'.substring(0, 200);
    }
  };

  return (
    <View style={styles.container}>
      <Avatar
        image={Images.restaurant}
        label={'Abebe Kebede'}
        contentContainerStyle={{
          backgroundColor: Colors.WHITE,
          borderRadius: 100,
          borderWidth: 1,
          borderColor: Colors.PRIMARY,
        }}
        labelStyle={{ fontFamily: Font.Bold, color: Colors.PRIMARY, fontSize: 24, top: 3 }}
      />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{'Abebe Kebede'}</Text>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.ratingNumber}>{10}</Text>
            <Rating ratingCount={5} imageSize={15} readonly startingValue={3} />
          </View>
        </View>
        <View style={styles.dateContainer}>
          <Text style={styles.date}>{moment().format('MMM D, YYYY')}</Text>
        </View>
        <View style={styles.ratingContainer}>
          <Text style={styles.ratingText}>{renderRatingText()}</Text>
          {true && (
            <TouchableOpacity onPress={toggleReadMore}>
              <Text style={styles.readMore}>{isExpanded ? 'Read Less' : 'Read More'}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 10,
    padding: 8,
    marginRight: 5,
    borderRadius: 16,
    backgroundColor: Colors.WHITE,
    borderColor: '#eee',
    borderWidth: 1,
    alignItems: 'center',
  },
  content: {
    marginLeft: 16,
    flex: 1,
  },
  header: {
    width: '75%',
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    borderColor: '#d9d9d9',
    borderRightWidth: 1,
    width: 1,
    height: 14,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  name: {
    fontSize: 18,
    fontFamily: Font.Bold,
    color: Colors.BLACK,
  },
  ratingNumber: {
    fontSize: 12,
    fontFamily: Font.Medium,
    marginRight: 3,
    color: Colors.BLACK,
  },
  dateContainer: {
    marginTop: 4,
  },
  date: {
    color: '#b4b4b4',
    fontSize: 14,
    fontFamily: Font.Medium,
  },
  ratingContainer: {
    width: '90%',
    marginTop: 8,
  },
  ratingText: {
    color: '#636363',
    fontSize: 14,
    fontFamily: Font.Medium,
  },
  readMore: {
    color: '#033373',
    fontSize: 16,
    marginTop: 8,
  },
});

export default RatingItem;
