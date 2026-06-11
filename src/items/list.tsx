import { Box, Text } from 'ink';
import type { Item } from './source';

interface ItemListProps {
  items: readonly Item[];
  selectedIndex: number;
}

export function ItemList({ items, selectedIndex }: ItemListProps) {
  return (
    <Box borderStyle="round" flexDirection="column" paddingX={1}>
      <Text bold>Items</Text>
      {items.map((item, index) => (
        <Text
          key={item.id}
          color={index === selectedIndex ? 'cyan' : undefined}
        >
          {index === selectedIndex ? '> ' : '  '}
          {item.label}
        </Text>
      ))}
    </Box>
  );
}
