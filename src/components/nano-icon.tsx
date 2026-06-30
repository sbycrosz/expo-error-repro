import { createNanoIconSet } from 'react-native-nano-icons';

import glyphMap from '@/assets/icons/nanoicons/NanoIcons.glyphmap.json';

export const NanoIcon = createNanoIconSet(
  glyphMap,
  require('@/assets/icons/nanoicons/NanoIcons.ttf'),
);
