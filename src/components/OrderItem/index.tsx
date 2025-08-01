import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Font from '../../assets/fonts/Typography';
import Colors from '../../style/Colors';
import moment from 'moment';
import Images from '../../assets';

interface OrderItemProps {
  onPress: () => void;
  item: any;
}

const OrderItem: React.FC<OrderItemProps> = ({ onPress, item }) => {
  return (
    <TouchableOpacity
      style={{ marginBottom: 30, backgroundColor: Colors.WHITE, padding: 5, borderRadius: 8 }}
      onPress={onPress}
    >
      <View style={{ flexDirection: 'row' }}>
        <View style={styles.imageCon}>
          <Image source={{ uri: item?.restaurant_id?.cover || item?.cover }} style={styles.image} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.row}>
            <View>
              <Text style={styles.txt}>{item?.restaurant_id?.name || item?.name}</Text>
              <Text style={styles.statusTxt}>
                Status: <Text style={{ color: Colors.SUCCESS }}>{item?.status}</Text>
              </Text>
            </View>
          </View>
          <View style={styles.bottomCon}>
            <Text style={styles.quantity}>{item?.total} Birr</Text>
            <Text style={styles.date}>{moment(item?.created_at).format('MMM D, Y')}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default OrderItem;

const styles = StyleSheet.create({
  imageCon: { padding: 5, borderRadius: 8 },
  image: { width: 90, height: 80, borderRadius: 8, resizeMode: 'contain' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: 16,
  },
  bottomCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    top: 15,
    marginLeft: 16,
  },
  statusTxt: {
    fontFamily: Font.Regular,
    color: Colors.SECONDARY,
    fontSize: 16,
    marginTop: 10,
  },
  date: { fontFamily: Font.Regular, color: Colors.BLACK, opacity: 0.6 },
  quantity: { fontFamily: Font.Bold, fontSize: 16, color: Colors.SECONDARY },
  txt: { fontFamily: Font.Bold, fontSize: 16, color: Colors.BLACK },
  description: {
    fontFamily: Font.Regular,
    fontSize: 14,
    color: Colors.BLACK,
    opacity: 0.5,
    marginTop: 10,
  },
});
