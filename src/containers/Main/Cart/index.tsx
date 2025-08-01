import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  FlatList,
  Platform,
} from 'react-native';
import React, { useState } from 'react';
import CartItem from '../../../components/CartItem';
import Colors from '../../../style/Colors';
import Font from '../../../assets/fonts/Typography';
import WishListItem from '../../../components/WishListItem';
import Button from '../../../components/Button';

const Cart = ({ navigation }) => {
  const [isCartActive, setCartActive] = useState(true);

  return (
    <View
      style={{
        backgroundColor: '#f9f9f9',
        paddingHorizontal: 16,
        flex: 1,
        paddingTop: Platform.OS === 'ios' ? 50 : 10,
      }}
    >
      <StatusBar backgroundColor={'#f9f9f9'} barStyle={'dark-content'} />
      <View style={Styles.actionContainer}>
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
          <Text style={Styles.actionTxt}>Cart</Text>
        </TouchableOpacity>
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
          <Text style={Styles.actionTxt}>My Wishlist</Text>
        </TouchableOpacity>
      </View>
      <View style={{ marginTop: 20 }}>
        <FlatList
          data={[1, 2, 3, 3, 3, 3, 3, 3, 3]}
          renderItem={() =>
            isCartActive ? (
              <CartItem onPress={() => navigation.navigate('OrderConfirm')} />
            ) : (
              <WishListItem onPress={() => {}} />
            )
          }
        />
      </View>
      {isCartActive && (
        <View style={Styles.btnCon}>
          <Button title="Proceed to Checkout" onPress={() => navigation.navigate('OrderConfirm')} />
        </View>
      )}
    </View>
  );
};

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

export default Cart;
