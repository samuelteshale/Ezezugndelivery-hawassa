import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../style/Colors';
import Font from '../../assets/fonts/Typography';

const WIDTH = Dimensions.get('screen').width / 2.3;

const style = StyleSheet.create({
  container: {
    height: WIDTH,
    width: WIDTH,
    marginRight: 8,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: 'red',
    borderWidth: 1,
    borderColor: '#f6f6f6',
    borderRadius: 10,
  },
  imageStyle: {
    height: WIDTH,
    width: WIDTH,
    resizeMode: 'contain',
  },
  productNameLabel: {
    marginTop: 15,
    alignItems: 'center',
    fontFamily: Font.Regular,
    fontSize: 15,
    color: Colors.BLACK,
  },
  productPriceLabel: {
    fontFamily: Font.Bold,
    color: Colors.BLACK,
    fontSize: 15,
    marginTop: 5,
  },
  colorContainer: {
    flexDirection: 'row',
  },
  colorindividualContainer: {
    marginHorizontal: 2,
    borderRadius: 100,
    marginTop: 10,
    borderWidth: 0.5,
    height: 20,
    width: 20,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: Colors.BLACK,
  },
  wishlistButtunContainer: {
    alignSelf: 'flex-end',
    marginEnd: 5,
    marginTop: 10,
  },
  discountContainer: {
    backgroundColor: '#f6f6f6',
    borderRadius: 10,
    width: 80,
    paddingVertical: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginStart: 5,
  },
  discountLabel: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
  },
  priceView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productdiscountPriceLabel: {
    color: Colors.RED,
    textDecorationLine: 'line-through',
    textDecorationColor: Colors.RED,
    marginTop: 5,
  },
});
export default style;
