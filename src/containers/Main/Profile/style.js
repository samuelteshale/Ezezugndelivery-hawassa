import { StyleSheet, Platform } from 'react-native';
import Colors from '../../../style/Colors';
import Font from '../../../assets/fonts/Typography';
export const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    paddingTop: Platform.OS === 'ios' ? 40 : 0,
  },
  topContainer: {
    justifyContent: 'center',
    width: '100%',
    height: 100,
  },
  ownerName: {
    fontFamily: Font.Bold,
    color: Colors.BLACK,
    textAlign: 'left',
    fontSize: 24,
  },
  avatarContainer: {
    borderColor: Colors.PRIMARY,
    borderWidth: 3,
    borderRadius: 100,
    padding: 0,
  },
  cameraContainer: {
    backgroundColor: Colors.WHITE,
    height: 40,
    width: 40,
    marginTop: 55,
    marginLeft: -25,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraIconStyle: {
    height: 27,
    width: 27,
  },
});
