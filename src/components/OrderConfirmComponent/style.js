import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../style/Colors';
import Font from '../../assets/fonts/Typography';
const WIDTH = Dimensions.get('screen').width / 3;

const style = StyleSheet.create({
  container: {
    marginHorizontal: 8,
    paddingVertical: 10,
    marginBottom: 10,
    flexDirection: 'row',
    marginEnd: 5,
    flex: 1,
  },
  quantityText: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    fontSize: 16,
  },
  priceText: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    fontSize: 16,
  },
  imageStyle: {
    height: 110,
    width: WIDTH,
    resizeMode: 'contain',
    borderRadius: 10,
  },
  productNameLabel: {
    marginTop: 5,
    alignItems: 'center',
    fontFamily: Font.Bold,
    fontSize: 15,
    color: Colors.BLACK,
  },
  productdescription: {
    marginTop: 5,
    alignItems: 'center',
    fontFamily: Font.Regular,
    fontSize: 15,
    color: Colors.BLACK,
  },
  imageContainer: {
    marginEnd: 10,
  },
  heartIconStyle: {
    height: 15,
    width: 15,
    resizeMode: 'contain',
    marginHorizontal: 5,
  },
  actionButtonContainer: {
    flexDirection: 'row',
    // marginTop: 10,
    marginEnd: 10,
  },
  rightSideContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // flex: 1,
    marginTop: 15,
  },
  amountContainer: {
    flexDirection: 'column',
    borderWidth: 1,
    borderColor: '#E9E0DD',
    borderRadius: 10,
    paddingHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingVertical: 5,
  },
  amountLabelStyle: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
  },
  actionButtonView: {
    width: 20,
    height: 20,
    borderRadius: 5,
    marginHorizontal: 5,
    backgroundColor: '#aaa',
    borderColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonIconStyle: {
    color: Colors.WHITE,
  },
  actionIconView: {
    height: 30,
    width: 30,
    borderWidth: 1,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginEnd: 5,
    borderColor: '#E9E0DD',
  },
});
export default style;
