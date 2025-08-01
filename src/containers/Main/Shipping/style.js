import { Platform, StatusBar, StyleSheet } from 'react-native';
import Colors from '../../../style/Colors';
import Font from '../../../assets/fonts/Typography';
const style = StyleSheet.create({
  container: {
    backgroundColor: '#f9f9f9',
    flex: 1,
    ...Platform.select({
      android: {
        paddingTop: StatusBar.currentHeight - 10,
      },
      ios: {
        paddingTop: 40,
      },
    }),
    paddingHorizontal: 15,
  },
  checkoutItemcontainer: {
    backgroundColor: Colors.WHITE,
    borderRadius: 20,
    flexDirection: 'row',
    padding: 15,
    marginTop: 10,
  },
  itemImageStyle: {
    height: 130,
    width: 130,
    borderRadius: 16,
    resizeMode: 'contain',
    marginEnd: 15,
  },
  itemNameLabel: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    fontSize: 18,
    marginVertical: 5,
  },
  itemDescriptionLabel: {
    color: Colors.BLACK,
  },
  shippingInfoContainer: {
    borderRadius: 20,
    paddingHorizontal: 20,
    backgroundColor: Colors.WHITE,
    marginTop: 15,
  },
  totalCartContainer: {
    borderRadius: 20,
    padding: 20,
    backgroundColor: Colors.WHITE,
    marginTop: 15,
    marginBottom: 20,
  },
  shippingInfoLabel: {
    fontFamily: Font.Bold,
    color: Colors.BLACK,
    fontSize: 18,
    marginVertical: 20,
  },
  textInputTitle: {
    color: Colors.BLACK,
    fontFamily: Font.Regular,
    marginVertical: 0,
  },
  textInputContainer: {
    borderRadius: 10,
    backgroundColor: '#f6f6f6',
    paddingHorizontal: 10,
    justifyContent: 'center',
    height: 50,
    marginTop: 10,
  },
  tectInputRowContainer: {
    marginVertical: 10,
  },
  termandconditionView: {
    marginVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  shippingMethodContainer: {
    marginVertical: 10,
  },
  shippingInnerContainer: {
    paddingVertical: 15,
    paddingStart: 15,
    borderWidth: 1,
    borderRadius: 16,
    marginVertical: 15,
    borderColor: '#E2E2E2',
  },
  shippingInnerContainerTitleLabel: {
    fontFamily: Font.Bold,
    color: Colors.BLACK,
    marginBottom: 5,
  },
  cartTotalLabel: {
    color: Colors.BLACK,
    fontFamily: Font.Bold,
    fontSize: 20,
    marginVertical: 15,
  },
  horizontalRender: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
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
  addAddressButtonContainer: {
    backgroundColor: Colors.PRIMARY,
    paddingVertical: 10,
    borderRadius: 10,
    width: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    alignSelf: 'flex-end',
  },
  addAddressLabelstyle: {
    color: Colors.WHITE,
    fontFamily: Font.Regular,
  },
  errorMessageLable: {
    marginTop: 10,
    color: Colors.RED,
    marginStart: 4
  }
});

export default style;
