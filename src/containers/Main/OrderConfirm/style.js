import { StyleSheet, Platform } from 'react-native';
import Colors from '../../../style/Colors';
import Font from '../../../assets/fonts/Typography';

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 0,
    paddingBottom: 50,
  },
  searchContainer: {
    width: '95%',
    marginEnd: 10,
    marginStart: 5,
    borderRadius: 32,
    backgroundColor: '#F9F9F9',
    height: 50,
    marginVertical: 10,
    flexDirection: 'row',
  },
  searchIconStyle: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
    marginTop: 15,
    marginHorizontal: 10,
  },
  searchTextInputContainer: {
    flex: 1,
  },
  productsRenderContainer: { marginTop: 20 },
  cartTotalContainer: {
    marginTop: 100,
    paddingHorizontal: 10,
  },
  cartTotalLabel: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    fontSize: 20,
    marginVertical: 20,
  },
  horizontalRender: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
  },
  titleLabel: {
    color: Colors.GRAY_DARK,
    fontSize: 17,
  },
  priceLabel: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    fontSize: 15,
  },
});
export default style;
