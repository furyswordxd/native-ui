import { updateTheme } from "./Theme";

const Colors = {
    primary: '#4199DA',
    secondary: '#18181B',
    tertiary: '#581C87',

    background: '#EAEFF6',
    foreground: '#FFFFFF',

    white: '#FFFFFF',
    light: '#F3F4F6',
    grey: '#A1A1AA',
    dark: '#3F3F46',
    black: '#18181B',

    greyScale: ['#0A0A0F', '#3F3F46', '#6B6B76', '#F6F6F8', '#FFFFFF'],

    info: '#4199DA',
    error: '#EF4444',
    success: '#16A34A',
    warning: '#F97316',
}

declare global {
    type Color = keyof typeof Colors;
}

export function updateColors(colors: Partial<typeof Colors>) {
    Object.assign(Colors, colors);
    updateTheme({});
}

export default Colors;