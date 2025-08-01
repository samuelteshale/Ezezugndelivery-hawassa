import { StyleSheet, Dimensions } from 'react-native';
const WIDTH = Dimensions.get('screen').width - 16;
interface Style {
  container: {
    height: number;
    width: number;
    resizeMode: string;
  };
}

const style: Style = StyleSheet.create({
  container: {
    height: 130,
    width: WIDTH,
    marginHorizontal: 8,
    resizeMode: 'contain',
  },
});
export default style;
