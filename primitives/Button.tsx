import React from "react";
import { Platform, Pressable, PressableProps, ViewStyle } from "react-native";
import Text from "./Text";
import { useComponentTheme } from "../Theme";

interface Props extends PressableProps {
    color?: string;
    textColor?: string;
    variant?: 'solid' | 'outline' | 'ghost' | 'link';
    disableShadow?: boolean;
    title?: string;
    style?: ViewStyle;
    leftElement?: React.JSX.Element;
    rightElement?: React.JSX.Element;
    children?: string | React.JSX.Element;
}


export default function Button({ variant = 'solid', color, textColor, disableShadow = false, title, style, leftElement, rightElement, children, ...props }: Props) {
    const { theme } = useComponentTheme('Button', { color, textColor, disableShadow }, variant);
    color = color || theme.color;
    textColor = textColor || theme.textColor;

    return <Pressable {...props}
        style={({ pressed }) => ({
            flexDirection: 'row', overflow: 'hidden',
            userSelect: Platform.OS == 'web' ? 'none' : undefined,
            alignItems: 'center', justifyContent: 'center',
            gap: 10, borderRadius: 10,
            paddingVertical: 10,
            paddingHorizontal: 20,

            ...theme.style,
            ...style,

            ...(props.disabled && { opacity: 0.5 }),
            transform: pressed ? [{ scale: 0.97 }] : style?.transform || [],
            opacity: pressed ? 0.5 : style?.opacity,
        })}
    >
        <>
            {leftElement}
            {(title || typeof children == 'string') &&
                <Text
                    variant={variant == 'link' ? 'subtitle' : 'key'}
                    style={{ color: textColor || color }}
                >
                    {title || children}
                </Text>}
            {typeof children != 'string' && children}
            {rightElement}
            {/* {props.disabled && <View style={{ ...StyleSheet.absoluteFill, width: '1000%', height: '1000%', backgroundColor: `${Colors.greyScale[4]}50` }} />} */}
        </>
    </Pressable>;
}