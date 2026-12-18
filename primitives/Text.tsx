import React from "react";
import { Text as DefaultText, TextStyle, TextProps } from "react-native";
import { useComponentTheme } from "../Theme";
import useCurrentLocale from "../Localization";

interface Props {
    children?: React.ReactNode;
}

interface Props extends TextProps {
    variant?: 'default' | 'heading' | 'key' | 'subtitle' | 'primary' | 'error';
    style?: TextStyle;
}

export default function Text({ variant = 'default', style, children, ...props }: Props) {
    const { theme } = useComponentTheme('Text', {}, variant);
    const currentLocale = useCurrentLocale().get();

    if (typeof children == 'string') {
        if (LOCALIZED_STRINGS[children]?.[currentLocale]) {
            children = LOCALIZED_STRINGS[children][currentLocale];
        }
    }

    return <DefaultText
        style={{
            ...theme.style,
            color: theme.color || theme.textColor,
            ...style
        }}
        {...props}
    >
        {children}
    </DefaultText>;
}