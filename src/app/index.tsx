import { StyleSheet, View } from 'react-native';

import { NanoIcon } from '@/components/nano-icon';

export default function HomeScreen() {
  const color =  '#000000';

  return (
    <View style={[styles.container]}>
      <NanoIcon name="heart" size={48} color={color} />
      <NanoIcon name="star" size={48} color={color} />
      <NanoIcon name="search" size={48} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
});

