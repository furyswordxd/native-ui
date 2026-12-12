import React from "react";
import { Image as DefaultImage, ImageProps, ImageStyle } from "react-native";
import { useComponentTheme } from "../Theme";

interface Props extends ImageProps {
    size?: number;
    style?: ImageStyle;
    alt?: string;
}

export default function Image({ size, style, alt, ...props }: Props) {
    const { theme } = useComponentTheme('Image');
    return <DefaultImage {...props}
        accessibilityLabel={alt}
        accessible={!!alt}
        style={{ width: size, height: size, ...theme.style as ImageStyle, ...style }}
    />;
}