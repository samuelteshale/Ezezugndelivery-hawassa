import { StyleSheet } from 'react-native';
import Colors from '../../style/Colors';
import Font from '../../assets/fonts/Typography';
export const Styles = StyleSheet.create({
  mainContainer: {
    paddingVertical: 10,
    flexDirection: 'row',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconStyle: {
    height: 50,
    width: 50,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    resizeMode: 'contain',
    height: 23,
    width: 23,
  },
  actionName: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    paddingBottom: 5,
    fontSize: 20,
  },
  lableContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  basicInfoView: {
    // marginLeft: 5,
  },
  name: {
    color: Colors.BLACK,
    fontFamily: Font.Regular,
    fontSize: 18,
  },
  value: {
    color: Colors.PRIMARY,
    fontFamily: Font.Medium,
    fontSize: 16,
  },
});
