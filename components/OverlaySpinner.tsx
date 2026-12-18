import React from "react";
import { ViewStyle, ActivityIndicator } from "react-native";
import View from "../layout/View";
import Text from "../primitives/Text";
import Colors from "../Colors";
import { useComponentTheme } from "../Theme";

interface Props {
    message?: string;
    opacity?: number;
    style?: ViewStyle;
    color?: string;
}

export default function OverlaySpinner({ message, opacity, style, color }: Props) {

    const { theme } = useComponentTheme('OverlaySpinner');
    color = color || theme.color;

    return (
        <View
            style={{
                position: 'absolute', width: '100%', height: '100%',
                backgroundColor: `${Colors.greyScale[4]}${((opacity || 0.5) * 100).toString(16)}`,
                top: 0, left: 0, right: 0, bottom: 0,
                justifyContent: 'center', alignItems: 'center',
                ...style
            }}
        >
            <ActivityIndicator size="large" color={color} />
            {message && <Text>{message}</Text>}
        </View>
    );
}