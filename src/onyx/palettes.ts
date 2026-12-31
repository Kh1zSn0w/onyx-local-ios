export const palettes = {
  oled: {
    label: 'OLED Black',
    background: '#000000',
    surface: '#121212',
    raised: '#242424',
    line: '#363636',
  },
  charcoal: {
    label: 'Charcoal',
    background: '#171819',
    surface: '#212325',
    raised: '#303235',
    line: '#444649',
  },
  gray: {
    label: 'Gray',
    background: '#303134',
    surface: '#3B3C40',
    raised: '#4A4B50',
    line: '#606167',
  },
};
export type Palette = keyof typeof palettes;

export function onyxColors(key: Palette) {
  const {background, surface, raised, line} = palettes[key] ?? palettes.oled;
  return {
    background,
    surface,
    surfaceVariant: raised,
    authorBubbleBackground: raised,
    surfaceContainerLowest: background,
    surfaceContainerLow: surface,
    surfaceContainer: surface,
    surfaceContainerHigh: raised,
    surfaceContainerHighest: raised,
    surfaceDim: background,
    surfaceBright: raised,
    menuBackground: surface,
    menuBackgroundActive: raised,
    menuSeparator: line,
    border: line,
    outlineVariant: line,
    searchBarBackground: raised,
    textSecondary: '#C2C3C6',
    placeholder: '#B2B2B7',
    onSurface: '#FAFAFA',
    onBackground: '#FAFAFA',
    text: '#FAFAFA',
    primary: '#BDB2FF',
    onPrimary: '#201937',
    primaryContainer: '#443977',
    onPrimaryContainer: '#F1EDFF',
    elevation: {
      level0: 'transparent',
      level1: surface,
      level2: surface,
      level3: raised,
      level4: raised,
      level5: raised,
    },
  };
}
