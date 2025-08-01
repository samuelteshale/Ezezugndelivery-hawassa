import { StyleSheet } from 'react-native';
import Colors from '../../style/Colors';
import Font from '../../assets/fonts/Typography';

const style = StyleSheet.create({
  container: {
    // height: 100,
    marginHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  specialOffersContainer: {
    // height: 140,
    marginHorizontal: 8,
    // justifyContent: 'center',
    // alignItems: 'center',
    marginTop: 10,
    borderWidth: 0.5,
    borderColor: Colors.GRAY,
    borderRadius: 10,
    padding: 3,
    paddingBottom: 10,
  },
  imageStyle: {
    height: 80,
    width: 80,
    backgroundColor: '#f9f9f9',
    borderRadius: 100,
    resizeMode: 'contain',
  },
  specialOffersImageStyle: {
    height: 120,
    width: 120,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    resizeMode: 'contain',
  },
  productNameLabel: {
    marginTop: 15,
    alignItems: 'center',
    fontFamily: Font.Regular,
    fontSize: 15,
    color: Colors.BLACK,
  },
  specialOffersProductNameLabel: {
    marginTop: 5,
    alignItems: 'flex-start',
    fontFamily: Font.Regular,
    fontSize: 15,
    color: Colors.BLACK,
    marginStart: 5,
  },
});
export default style;
