import React from "react";
import { ImageURISource } from "react-native";
import Box from "../layout/Box";
import Image from "../primitives/Image";
import Text from "../primitives/Text";
import { useComponentTheme } from "../Theme";
import Colors from "../Colors";

interface Props {
    source?: ImageURISource;
    alt?: string;
    size?: number;
    color?: string;
    textColor?: string;
}

export default function Avatar({ source, size = 50, color, textColor, alt }: Props) {
    const { theme } = useComponentTheme('Avatar');
    color = color || theme.color;
    textColor = textColor || theme.textColor;

    return (<Box style={{
        width: size, height: size, borderRadius: size,
        backgroundColor: color, overflow: 'hidden',
        justifyContent: 'center', alignItems: 'center'
    }}>
        <Text style={{ fontSize: 18, fontWeight: '600', color: textColor }}>{alt}</Text>
        {source && <Image resizeMode='cover' source={source} style={{ position: 'absolute', width: '100%', height: '100%' }} />}
    </Box>);
}