import { hookstate, useHookstate } from "@hookstate/core";
import { ImageStyle, TextStyle, ViewStyle } from "react-native";
import Colors from "./Colors";

type Style = TextStyle | ViewStyle | ImageStyle;
type FunctionalStyle = (props?: any) => Style;

declare global {

    interface ComponentTheme {
        color?: string;
        textColor?: string;
        defaultStyle?: Style;
        functionalStyle?: FunctionalStyle;
        variants?: {
            [variant: string]: {
                color?: string;
                textColor?: string;
                defaultStyle?: Style;
                functionalStyle?: FunctionalStyle;
            }
        }
        style?: Style;
    }

    interface ThemeType {
        [component: string]: ComponentTheme;
    }

}

const shadowConfig = {
    elevation: 3,
    shadowColor: 'black',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
};

function getBaseTheme() {
    const theme: ThemeType = {
        Box: {},
        View: {
            defaultStyle: {
                width: '100%',
                gap: 5,
            }
        },
        Card: {
            defaultStyle: {
                backgroundColor: Colors.foreground,
                borderRadius: 10,
                padding: 20,
            }
        },
        VStack: {},
        HStack: {
            defaultStyle: {
                alignItems: 'center'
            }
        },
        ScrollView: {
            defaultStyle: {
                alignItems: 'center',
                minHeight: '100%',
                flexGrow: 1
            }
        },
        Image: {},
        Text: {
            defaultStyle: {
                fontSize: 13,
                fontWeight: '500',
            },
            variants: {
                'heading': {
                    color: Colors.greyScale[0],
                    defaultStyle: {
                        fontWeight: '600',
                        fontSize: 20,
                    }
                },
                'key': {
                    color: Colors.greyScale[1],
                    defaultStyle: {
                        fontWeight: '600',
                        fontSize: 14,
                    }
                },
                'subtitle': {
                    color: Colors.greyScale[2],
                },
                'error': {
                    color: Colors.error,
                },
                'default': {
                    color: Colors.greyScale[1],
                },
            }
        },
        Button: {
            variants: {
                'solid': {
                    color: Colors.secondary,
                    textColor: Colors.white,
                    functionalStyle: ({ color, disableShadow }: { color: string, disableShadow?: boolean }) => ({
                        backgroundColor: color || Colors.secondary,
                        ...(!disableShadow && shadowConfig)
                    })
                },
                'outline': {
                    color: Colors.secondary,
                    functionalStyle: ({ color }: { color: string }) => ({
                        borderWidth: 1,
                        borderColor: color || Colors.secondary,
                    })
                },
                'ghost': {},
                'link': {
                    defaultStyle: {
                        paddingVertical: undefined as any,
                        paddingHorizontal: undefined as any,
                    }
                }
            }
        },
        IconButton: {
            color: Colors.secondary,
        },
        Icon: {
            color: Colors.greyScale[1],
        },
        Input: {},
        Divider: {
            defaultStyle: {
                height: 1,
                backgroundColor: `${Colors.greyScale[2]}75`,
                marginTop: 5, marginBottom: 5,
            }
        },
        OverlaySpinner: {
            color: Colors.primary,
        },
        Avatar: {
            color: Colors.greyScale[1],
            textColor: Colors.greyScale[4],
        },
    };
    return theme;
}

const ThemeState = hookstate<ThemeType>(getBaseTheme());

export function updateTheme(theme: ThemeType) {
    ThemeState.merge({ ...getBaseTheme(), ...theme });
}

export function useTheme() {
    const themeState = useHookstate(ThemeState);
    const theme = themeState.get({ noproxy: true }) as ThemeType;

    return { theme, updateTheme };
}

export function useComponentTheme(component: string, props?: any, variant?: string) {
    const themeState = useHookstate(ThemeState[component]);
    const theme = themeState.get({ noproxy: true }) as ComponentTheme;

    theme.color = theme.variants?.[variant]?.color || theme.color;
    theme.textColor = theme.variants?.[variant]?.textColor || theme.textColor;
    theme.style = {
        ...theme.defaultStyle,
        ...theme.functionalStyle?.(props),
        ...theme.variants?.[variant]?.defaultStyle,
        ...theme.variants?.[variant]?.functionalStyle?.(props),
    };

    return { theme };
}