import { StyleSheet, Platform } from 'react-native';
import Colors from '../../../style/Colors';
import Font from '../../../assets/fonts/Typography';

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
    paddingTop: Platform.OS === 'ios' ? 40 : 0,
  },
  searchContainer: {
    width: '95%',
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
    color: Colors.BLACK,
    fontFamily: Font.Regular,
    fontSize: 16,
  },
  shopbycategoriesView: {
    // marginBottom: 10,
    // marginTop: 10,
  },
  newArrivalView: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    fontSize: 17,
    marginVertical: 0,
  },
  flashSaleView: {
    marginVertical: 10,
  },
  topBrandView: {
    marginVertical: 10,
  },
  shopbycategoriesLabel: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    fontSize: 18,
    marginLeft: 16,
    marginVertical: 10,
  },
  timeCounterLabel: {
    marginEnd: 15,
    marginTop: 10,
    color: Colors.BLACK,
    fontFamily: Font.Bold,
  },
});
export default style;
