import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StatusBar, StyleSheet, ScrollView, Platform } from 'react-native';
import Colors from '../../../style/Colors';
import GoBack from '../../../components/GoBack';
import { Rating } from 'react-native-ratings';
import Font from '../../../assets/fonts/Typography';
import Button from '../../../components/Button';
// import { useRequest } from '../../../Hooks/useRequest';
// import { addReview$ } from '../../../api/addReview';
// import { useUserStore } from '../../../stores/userStore';
// import { Notifier } from 'react-native-notifier';
// import CustomAlert from '../../../components/CustomAlert';
// import { updateReview$ } from '../../../api/updateReview';

const RateProduct = ({ navigation, route }) => {
  // const { item, ownReview } = route.params;

  const [review, setReview] = useState('');
  const [rating, setRating] = useState('');
  // const submitRatingReq = useRequest();
  // const updatingReq = useRequest();

  // const { user } = useUserStore(({ user }) => ({ user }));

  // const onSubmit = () => {
  //   submitRatingReq.doRequest(
  //     addReview$(
  //       {
  //         review: review,
  //         rating: rating,
  //         pid: item?.productid,
  //       },
  //       user?.accesstoken,
  //     ),
  //   );
  // };
  // const OnUpdate = () => {
  //   updatingReq.doRequest(
  //     updateReview$(
  //       {
  //         review: review,
  //         rating: rating,
  //         pid: item?.productid,
  //       },
  //       user?.accesstoken,
  //     ),
  //   );
  // };

  // useEffect(() => {
  //   let mounted = true;
  //   if (mounted && updatingReq.isSuccess) {
  //     Notifier.showNotification({
  //       title: 'Review',
  //       description: 'Review Updated Successfully',
  //       Component: CustomAlert,
  //       duration: 5000,
  //       componentProps: {
  //         alertType: 'success',
  //       },
  //     });
  //     navigation.replace('Rating', { item, isReviewed: true });
  //   }
  //   return () => {
  //     mounted = false;
  //   };
  // }, [updatingReq.isSuccess]);

  // useEffect(() => {
  //   let mounted = true;
  //   if (mounted && submitRatingReq.isSuccess) {
  //     Notifier.showNotification({
  //       title: 'Review',
  //       description: 'Review Submitted Successfully',
  //       Component: CustomAlert,
  //       duration: 5000,
  //       componentProps: {
  //         alertType: 'success',
  //       },
  //     });
  //     navigation.replace('Rating', { item, isReviewed: true });
  //   }
  //   return () => {
  //     mounted = false;
  //   };
  // }, [submitRatingReq.isSuccess]);

  const error = rating === '';

  return (
    <View style={styles.container}>
      <View style={{ marginLeft: 16 }}>
        <GoBack title="Rate Product" />
      </View>
      <StatusBar barStyle={'dark-content'} />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.mainContainer}>
          <View style={styles.ratingWrapper}>
            <Rating
              ratingCount={5}
              imageSize={40}
              startingValue={0}
              onFinishRating={(text) => {
                setRating(text);
              }}
            />
          </View>
          {error && <Text style={styles.errorTxt}>Please select a rating</Text>}
          <Text style={styles.reviewTitle}>Write a Review</Text>
          <TextInput
            placeholder="Write your review here"
            placeholderTextColor={'#B4B4B4'}
            style={styles.textInput}
            multiline
            value={review}
            onChangeText={(text) => {
              setReview(text);
            }}
            maxLength={500}
          />
          <Text
            style={{
              fontSize: 14,
              fontFamily: Font.Regular,
              color: 'rgba(0, 0, 0, 0.6)',
            }}
          >
            {500 - review?.length} Words Remaining
          </Text>
        </View>
      </ScrollView>
      <View style={styles.buttonContainer}>
        {/* {Object.keys(ownReview).length > 0 ? (
          <Button
            title="Update Review"
            onPress={() => {
              if (!error) {
                OnUpdate();
              }
            }}
            loading={updatingReq?.isLoading}
          />
        ) : ( */}
        <Button
          title="Submit Review"
          onPress={() => {
            if (!error) {
              navigation.goBack();
            }
          }}
        />
        {/* )} */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
    paddingTop: Platform.OS === 'ios' ? 40 : 0,
  },
  mainContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  errorTxt: {
    fontSize: 14,
    fontFamily: Font.Regular,
    color: 'red',
    marginBottom: 16,
  },
  ratingWrapper: {
    paddingHorizontal: 20,
    borderColor: '#D9D9D9',
    borderWidth: 1,
    paddingVertical: 15,
    borderRadius: 18,
    marginTop: 40,
  },
  reviewTitle: {
    fontSize: 18,
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    marginBottom: 5,
  },
  textInput: {
    fontSize: 16,
    color: Colors.BLACK,
    fontFamily: Font.Regular,
    height: 130,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  buttonContainer: {
    backgroundColor: Colors.WHITE,
    paddingVertical: 15,
    paddingHorizontal: 16,
    elevation: 5,
    shadowColor: Colors.BLACK,
  },
});

export default RateProduct;
