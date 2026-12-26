import React from "react";
import "./IconSetup";
import AntDesign, { type AntDesignIconName } from "@react-native-vector-icons/ant-design/src/static";
import Entypo, { type EntypoIconName } from "@react-native-vector-icons/entypo/src/static";
import EvilIcons, { type EvilIconsIconName } from "@react-native-vector-icons/evil-icons/src/static";
import Feather, { type FeatherIconName } from "@react-native-vector-icons/feather/src/static";
import FontAwesome, { type FontAwesomeIconName } from "@react-native-vector-icons/fontawesome/src/static";
import FontAwesome5, { type FontAwesome5IconName } from "@react-native-vector-icons/fontawesome5/src/static";
import Fontisto, { type FontistoIconName } from "@react-native-vector-icons/fontisto/src/static";
import Foundation, { type FoundationIconName } from "@react-native-vector-icons/foundation/src/static";
import Ionicons, { type IoniconsIconName } from "@react-native-vector-icons/ionicons/src/static";
import MaterialIcon, { type MaterialIconsIconName } from "@react-native-vector-icons/material-icons/src/static";
import MaterialDesignIcon, { type MaterialDesignIconsIconName } from "@react-native-vector-icons/material-design-icons/src/static";
import Octicons, { type OcticonsIconName } from "@react-native-vector-icons/octicons/src/static";
import SimpleLineIcons, { type SimpleLineIconsIconName } from "@react-native-vector-icons/simple-line-icons/src/static";
import Zocial, { type ZocialIconName } from "@react-native-vector-icons/zocial/src/static";

import { useComponentTheme } from "../Theme";

type IconNameMap = {
    MaterialCommunity: MaterialDesignIconsIconName;
    MaterialDesign: MaterialDesignIconsIconName;
    AntDesign: AntDesignIconName;
    Entypo: EntypoIconName;
    EvilIcons: EvilIconsIconName;
    Feather: FeatherIconName;
    FontAwesome: FontAwesomeIconName;
    FontAwesome5: FontAwesome5IconName;
    Fontisto: FontistoIconName;
    Foundation: FoundationIconName;
    Ionicons: IoniconsIconName;
    Material: MaterialIconsIconName;
    Octicons: OcticonsIconName;
    SimpleLineIcons: SimpleLineIconsIconName;
    Zocial: ZocialIconName;
};

export type IconType = keyof IconNameMap;

export type IconProps<T extends IconType = 'MaterialCommunity'> = {
    name: IconNameMap[T];
    type?: T;
    size?: number;
    color?: string;
};

export default function Icon<T extends IconType = 'MaterialCommunity'>({
    name, size = 24, color, type
}: IconProps<T>) {
    const { theme } = useComponentTheme('Icon');
    color = color || theme.color;

    switch (type) {
        case "AntDesign":
            return <AntDesign name={name as AntDesignIconName} size={size} color={color} />;
        case "Entypo":
            return <Entypo name={name as EntypoIconName} size={size} color={color} />;
        case "EvilIcons":
            return <EvilIcons name={name as EvilIconsIconName} size={size} color={color} />;
        case "Feather":
            return <Feather name={name as FeatherIconName} size={size} color={color} />;
        case "FontAwesome5":
            return <FontAwesome5 {...({ name, size, color } as React.ComponentProps<typeof FontAwesome5>)} />;
        case "FontAwesome":
            return <FontAwesome name={name as FontAwesomeIconName} size={size} color={color} />;
        case "Fontisto":
            return <Fontisto name={name as FontistoIconName} size={size} color={color} />;
        case "Foundation":
            return <Foundation name={name as FoundationIconName} size={size} color={color} />;
        case "Ionicons":
            return <Ionicons name={name as IoniconsIconName} size={size} color={color} />;
        case "Material":
            return <MaterialIcon name={name as MaterialIconsIconName} size={size} color={color} />;
        case "Octicons":
            return <Octicons name={name as OcticonsIconName} size={size} color={color} />;
        case "SimpleLineIcons":
            return <SimpleLineIcons name={name as SimpleLineIconsIconName} size={size} color={color} />;
        case "Zocial":
            return <Zocial name={name as ZocialIconName} size={size} color={color} />;
        case "MaterialCommunity":
        case "MaterialDesign":
        default:
            return <MaterialDesignIcon name={name as MaterialDesignIconsIconName} size={size} color={color} />;
    }
}
