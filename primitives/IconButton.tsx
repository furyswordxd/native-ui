import React from "react";
import { PressableProps, ViewStyle } from "react-native";
import Icon from "./Icon";
import Button from "./Button";
import { useComponentTheme } from "../Theme";

interface Props extends PressableProps {
    name: string;
    color?: string;
    type?: 'AntDesign' | 'Fontisto' | 'Material' | 'MaterialCommunity' | 'Entypo' | 'FontAwesome5' | 'Ionicons' | 'Zocial'
    | 'EvilIcons' | 'Feather' | 'FontAwesome' | 'Foundation' | 'Octicons' | 'SimpleLineIcons';
    size?: number;
    style?: ViewStyle;
}

export default function IconButton({ name, type, size, color, style, ...props }: Props) {
    const { theme } = useComponentTheme('IconButton');
    color = color || theme.color;

    return (
        <Button variant="link" style={{ padding: 10, ...style }} {...props}>
            <Icon name={name} type={type} size={size} color={color} />
        </Button>);
}