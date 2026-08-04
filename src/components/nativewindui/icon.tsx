import Feather from '@expo/vector-icons/Feather';
import type { ComponentProps } from 'react';

export function Icon(props: ComponentProps<typeof Feather>) {
  return <Feather {...props} />;
}
