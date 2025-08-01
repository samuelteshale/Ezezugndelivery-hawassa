import {
  View,
  Text,
  StatusBar,
  Image,
  StyleSheet,
  ScrollView,
  Platform,
  FlatList,
} from 'react-native';
import React from 'react';
import Colors from '../../../style/Colors';
import GoBack from '../../../components/GoBack';
import Font from '../../../assets/fonts/Typography';
import { Divider } from '@react-native-material/core';
import Images from '../../../assets';

const OrderDetail = ({ navigation, route }) => {
  const { item } = route?.params;
  console.log('item OrderDetail ==>', item);
  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 16,
        backgroundColor: Colors.WHITE,
        paddingTop: Platform.OS === 'ios' ? 40 : 0,
      }}
    >
      <StatusBar backgroundColor={Colors.WHITE} />
      <GoBack title="Order Detail" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <FlatList
          data={item?.order[0]?.item_id}
          renderItem={({ item, index }) => {
            return (
              <View style={styles.productCon}>
                <View style={styles.imageCon}>
                  <Image source={{ uri: item?.cover }} style={styles.image} />
                </View>
                <View style={{ marginLeft: 10 }}>
                  <View style={{ marginLeft: 10 }}>
                    <Text style={styles.txt}>{(item?.name || item?.name).toUpperCase()}</Text>
                    <Text style={styles.description}>Price: {item?.price || item?.price} ETB</Text>
                  </View>
                </View>
              </View>
            );
          }}
        />
        {/* {item?.order[0]?.item_id?.map((order) => (
            <View style={{ marginLeft: 10 }}>
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.txt}>{(order?.name || item?.name).toUpperCase()}</Text>
                <Text style={styles.description}>Price: {order?.price || item?.price} ETB</Text>
              </View>
            </View>
          ))} */}

        <View style={{ marginVertical: 20 }}>
          <View style={styles.horizontalRender}>
            <Text style={styles.titleLabel}>Subtotal</Text>
            <Text style={styles.priceLabel}>{item?.total || item?.price} Birr</Text>
          </View>
          <View style={styles.horizontalRender}>
            <Text style={{ fontFamily: Font.Regular, color: Colors.BLACK, marginTop: 10 }}>
              Quantity
            </Text>
            <Text style={{ fontFamily: Font.Regular, color: Colors.BLACK, marginTop: 10 }}>
              {item?.order[0]?.quantity || item?.quantity}
            </Text>
          </View>
          <View style={styles.horizontalRender}>
            <Text style={styles.titleLabel}>Packging</Text>
            <Text style={styles.priceLabel}>
              {item?.order[0]?.item_id[0]?.packageFee || 0} Birr
            </Text>
          </View>
          <View style={{ marginBottom: 15 }} />
          <Divider />
          <View style={styles.horizontalRender}>
            <Text style={styles.titleLabel}>Total</Text>
            <Text style={styles.priceLabel}>{item?.grandTotal || item?.price} Birr</Text>
          </View>
        </View>
        <Text style={{ fontFamily: Font.Bold, fontSize: 18, color: Colors.BLACK }}>
          Order Status
        </Text>
        {item?.status !== 'cancelled' ? (
          <View style={styles.statusCon}>
            <View style={styles.row}>
              <View
                style={[
                  styles.tickCon,
                  {
                    backgroundColor:
                      item?.status === 'pending' ||
                      item?.status === 'preparing' ||
                      item?.status === 'out_for_delivery' ||
                      item?.status === 'delivered'
                        ? Colors.SUCCESS
                        : Colors.GRAY_DARK,
                  },
                ]}
              >
                <Image source={Images.tick} style={{ width: 12, height: 12 }} />
              </View>
              <Text style={styles.statusText}>Order Pending</Text>
            </View>
            <View
              style={[
                styles.statusDiv,
                {
                  backgroundColor:
                    item?.status === 'preparing' ||
                    item?.status === 'out_for_delivery' ||
                    item?.status === 'delivered' ||
                    item?.status === ''
                      ? Colors.SUCCESS
                      : Colors.GRAY_DARK,
                },
              ]}
            />
            <View style={styles.row}>
              <View
                style={[
                  styles.tickCon,
                  {
                    backgroundColor:
                      item?.status === 'preparing' ||
                      item?.status === 'delivered' ||
                      item?.status === 'out_for_delivery' ||
                      item?.status === 'delivered'
                        ? Colors.SUCCESS
                        : Colors.GRAY_DARK,
                  },
                ]}
              >
                <Image source={Images.tick} style={{ width: 12, height: 12 }} />
              </View>
              <Text style={styles.statusText}>Order Preparing</Text>
            </View>
            <View
              style={[
                styles.statusDiv,
                {
                  backgroundColor:
                    item?.status === 'out_for_delivery' ||
                    item?.status === 'delivered' ||
                    item?.status === 'cancelled'
                      ? Colors.SUCCESS
                      : Colors.GRAY_DARK,
                },
              ]}
            />
            <View style={styles.row}>
              <View
                style={[
                  styles.tickCon,
                  {
                    backgroundColor:
                      item?.status === 'out_for_delivery' ||
                      item?.status === 'delivered' ||
                      item?.status === 'cancelled'
                        ? Colors.SUCCESS
                        : Colors.GRAY_DARK,
                  },
                ]}
              >
                <Image source={Images.tick} style={{ width: 12, height: 12 }} />
              </View>
              <Text style={styles.statusText}>Out for Delivery</Text>
            </View>
            <View
              style={[
                styles.statusDiv,
                {
                  backgroundColor: item?.status === 'delivered' ? Colors.SUCCESS : Colors.GRAY_DARK,
                },
              ]}
            />
            <View style={styles.row}>
              <View
                style={[
                  styles.tickCon,
                  {
                    backgroundColor:
                      item?.status === 'delivered' ? Colors.SUCCESS : Colors.GRAY_DARK,
                  },
                ]}
              >
                <Image source={Images.tick} style={{ width: 12, height: 12 }} />
              </View>
              <Text style={styles.statusText}>Order Delivered</Text>
            </View>
            {item?.status === 'cancelled' && (
              <>
                <View style={[styles.statusDiv, { backgroundColor: Colors.DANGER }]} />
                <View style={styles.row}>
                  <View style={[styles.tickCon, { backgroundColor: Colors.DANGER }]}>
                    <Image source={Images.tick} style={{ width: 12, height: 12 }} />
                  </View>
                  <Text style={[styles.statusText, { color: Colors.DANGER }]}>Order Cancelled</Text>
                </View>
              </>
            )}
          </View>
        ) : (
          <View
            style={{
              marginTop: 20,
              borderWidth: 1,
              borderRadius: 10,
              paddingVertical: 20,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontFamily: Font.Bold,
                fontSize: 18,
                color: Colors.RED,

                alignItems: 'center',
              }}
            >
              Order Cancelled
            </Text>
          </View>
        )}
        <Text style={{ fontFamily: Font.Bold, fontSize: 18, color: Colors.BLACK, marginTop: 20 }}>
          Delivery Address
        </Text>
        <View style={[styles.statusCon, { marginBottom: 20 }]}>
          <Text style={{ fontFamily: Font.Bold, fontSize: 16, color: Colors.SECONDARY }}>
            {item?.address || item?.address}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  imageCon: { padding: 5, borderRadius: 8 },
  image: { width: 90, height: 90, borderRadius: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDiv: {
    width: 2,
    backgroundColor: Colors.SUCCESS,
    height: 55,
    marginLeft: 9,
  },
  statusCon: {
    borderWidth: 1,
    borderColor: '#cacaca',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'flex-start',
  },
  productCon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cacaca',
    padding: 10,
    borderRadius: 8,
    marginTop: 20,
  },
  statusText: { color: Colors.BLACK, fontFamily: Font.Regular },

  tickCon: {
    borderRadius: 100,
    backgroundColor: Colors.SUCCESS,
    width: 20,
    height: 20,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  txt: { fontFamily: Font.Bold, fontSize: 16, color: Colors.BLACK },
  description: {
    fontFamily: Font.Bold,
    fontSize: 14,
    color: Colors.BLACK,
    opacity: 0.5,
    marginTop: 10,
  },
  horizontalRender: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
  },
  titleLabel: {
    color: Colors.GRAY_DARK,
    fontSize: 16,
  },
  priceLabel: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    fontSize: 14,
  },
});

export default OrderDetail;
