import React, { FC } from 'react';
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  ActivityIndicator,
} from 'react-native';
import Font from '../../assets/fonts/Typography';
import Colors from '../../style/Colors';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
}

const Button: FC<ButtonProps> = ({ loading, onPress, title, style, ...props }) => {
  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      {...props}
      disabled={loading}
    >
      {loading && <ActivityIndicator color={Colors.WHITE} />}
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    color: '#fff',
    fontFamily: Font.Bold,
    textAlign: 'left',
    marginHorizontal: 10,
  },
  container: {
    borderRadius: 8,
    flexDirection: 'row',
    backgroundColor: Colors.PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
});

export default Button;
