import { Box, Text } from 'ink';
import type { Item } from './source';

interface ItemDetailProps {
  item: Item;
}

export function ItemDetail({ item }: ItemDetailProps) {
  return (
    <Box borderStyle="round" flexDirection="column" paddingX={1}>
      <Text bold>Selected item</Text>
      <Text>{item.label}</Text>
      <Text dimColor>{item.description}</Text>
    </Box>
  );
}
