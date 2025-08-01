import React from "react";
import { ActivityIndicator, View, ViewStyle } from "react-native";
import style from "./style";
import Colors from "../../style/Colors";

interface ILoadingComponentProps {
    height: number;
}

const LoadingComponent: React.FC<ILoadingComponentProps> = ({ height }) => {
    return (
        <View style={[style.container, { height: height }] as ViewStyle}>
            <ActivityIndicator color={Colors.PRIMARY} size={'large'} />
        </View>
    );
}

export default LoadingComponent;
