import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Images from '../../assets';
import Font from '../../assets/fonts/Typography';
import Colors from '../../style/Colors';

interface CartItemProps {
  onPress: () => void;
}

const CartItem: React.FC<CartItemProps> = ({ onPress }) => {
  const [quantity, setQuantity] = useState(1);

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  return (
    <TouchableOpacity
      style={{ marginBottom: 30, backgroundColor: Colors.WHITE, padding: 10, borderRadius: 8 }}
      onPress={onPress}
    >
      <View style={{ flexDirection: 'row' }}>
        <View style={styles.imageCon}>
          <Image source={Images.restaurant} style={styles.image} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.row}>
            <View>
              <Text style={styles.txt}>Dolce Vita</Text>
            </View>
            <TouchableOpacity style={styles.deleteBtn}>
              <Image source={Images.delete} style={{ width: 20, height: 20 }} />
            </TouchableOpacity>
          </View>
          <View style={styles.bottomCon}>
            <Text style={styles.quantity}>20,000 Birr</Text>
            <View style={styles.actionCon}>
              <TouchableOpacity style={styles.actionBtn} onPress={decreaseQuantity}>
                <Text style={styles.actionText}>-</Text>
              </TouchableOpacity>
              <View style={styles.counterCon}>
                <Text style={styles.actionText}>{quantity}</Text>
              </View>
              <TouchableOpacity style={styles.actionBtn} onPress={increaseQuantity}>
                <Text style={styles.actionText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
      <TouchableOpacity style={styles.btn}>
        <Text style={styles.textBtn}>Save for Later</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default CartItem;

const styles = StyleSheet.create({
  imageCon: { padding: 5, borderRadius: 8 },
  image: { width: 90, height: 90, borderRadius: 8 },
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
    top: 20,
    marginLeft: 16,
  },

  btn: {
    borderWidth: 1,
    borderColor: Colors.PRIMARY,
    alignItems: 'center',
    borderRadius: 8,
    paddingVertical: 10,
    marginTop: 10,
  },
  textBtn: {
    fontFamily: Font.Regular,
    fontSize: 16,
    color: Colors.BLACK,
  },
  deleteBtn: {
    backgroundColor: '#f4f4f4',
    paddingVertical: 5,
    paddingHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    borderRadius: 8,
  },
  actionText: { fontFamily: Font.Bold, color: Colors.BLACK, fontSize: 16 },
  counterCon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtn: {
    width: 40,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  quantity: { fontFamily: Font.Bold, fontSize: 16, color: Colors.SECONDARY },
  txt: { fontFamily: Font.Bold, fontSize: 16, color: Colors.BLACK },
  description: {
    fontFamily: Font.Regular,
    fontSize: 14,
    color: Colors.BLACK,
    opacity: 0.5,
    marginTop: 10,
  },
  actionCon: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    height: 30,
    backgroundColor: '#F4F4F4',
    borderRadius: 8,
  },
});
