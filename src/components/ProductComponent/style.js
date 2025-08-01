import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../style/Colors';
import Font from '../../assets/fonts/Typography';
const WIDTH = Dimensions.get('screen').width / 2.5;
const WIDTHTwo = Dimensions.get('screen').width / 2.2;

const style = StyleSheet.create({
  container: {
    backgroundColor: Colors.WHITE,
    marginRight: 8,
    marginBottom: 10,
    borderWidth: 1,
    padding: 10,
    borderColor: '#f6f6f6',
    borderRadius: 8,
    width: WIDTHTwo
  },
  imageStyle: {
    height: 180,
    width: WIDTH,
    resizeMode: 'contain',
  },
  productNameLabel: {
    marginTop: 15,
    alignItems: 'center',
    fontFamily: Font.Bold,
    fontSize: 16,
    color: Colors.BLACK,
  },
  productPriceLabel: {
    fontFamily: Font.Bold,
    color: Colors.BLACK,
    fontSize: 16,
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
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: Colors.BLACK,
  },
  discountContainer: {
    // backgroundColor: '#f6f6f6',
    borderRadius: 100,
    width: 70,
    paddingVertical: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  discountLabel: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    fontSize: 12,
  },
  productdiscountPriceLabel: {
    color: '#9a9a9a',
    fontFamily: Font.Regular,
    textDecorationLine: 'line-through',
    marginTop: 10,
  },
});
export default style;
