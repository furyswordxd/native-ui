import React from "react";
import { PressableProps, ViewStyle } from "react-native";
import Icon, { type IconProps, type IconType } from "./Icon";
import Button from "./Button";
import { useComponentTheme } from "../Theme";

type Props<T extends IconType = 'MaterialDesign'> = PressableProps & IconProps<T> & {
    style?: ViewStyle;
};

export default function IconButton<T extends IconType = 'MaterialDesign'>({
    name, type, size, color, style, ...props
}: Props<T>) {
    const { theme } = useComponentTheme('IconButton');
    color = color || theme.color;

    return (<Button variant="link" style={{ padding: 10, ...(style as ViewStyle) }} {...props}>
        <Icon name={name} type={type} size={size} color={color} />
    </Button>);
}