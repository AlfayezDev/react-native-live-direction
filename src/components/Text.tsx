import { Text as RNText, type TextProps } from 'react-native';

import { fonts } from '../theme';

type Props = TextProps & {
  weight?: keyof typeof fonts;
};

export function Text({ weight = 'regular', style, ...rest }: Props) {
  return <RNText {...rest} style={[{ fontFamily: fonts[weight] }, style]} />;
}
