import { Box, Text, useApp, useInput } from 'ink';
import { useEffect, useState } from 'react';
import { ItemDetail } from './items/detail';
import { ItemList } from './items/list';
import { constrainSelection, moveSelection } from './items/selection';
import type { Item, ItemSource } from './items/source';

type LoadState =
  | { status: 'loading' }
  | { status: 'ready'; items: readonly Item[] }
  | { status: 'empty' }
  | { status: 'failed'; message: string };

interface ScreenProps {
  source: ItemSource;
}

export function Screen({ source }: ScreenProps) {
  const { exit } = useApp();
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [loadState, setLoadState] = useState<LoadState>({ status: 'loading' });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showDetail, setShowDetail] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: A reload request intentionally restarts the active load.
  useEffect(() => {
    const controller = new AbortController();

    setLoadState({ status: 'loading' });

    source.load(controller.signal).then(
      (items) => {
        if (controller.signal.aborted) {
          return;
        }

        if (items.length === 0) {
          setSelectedIndex(0);
          setShowDetail(false);
          setLoadState({ status: 'empty' });
          return;
        }

        setSelectedIndex((currentIndex) =>
          constrainSelection(currentIndex, items.length),
        );
        setLoadState({ items, status: 'ready' });
      },
      (error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        const message = error instanceof Error ? error.message : String(error);
        setShowDetail(false);
        setLoadState({ message, status: 'failed' });
      },
    );

    return () => {
      controller.abort();
    };
  }, [loadAttempt, source]);

  useInput((input, key) => {
    if (input === 'q') {
      exit();
      return;
    }

    if (input === 'r') {
      setShowDetail(false);
      setLoadAttempt((attempt) => attempt + 1);
      return;
    }

    if (loadState.status !== 'ready') {
      return;
    }

    if (key.upArrow || key.downArrow) {
      const direction = key.upArrow ? -1 : 1;
      setShowDetail(false);
      setSelectedIndex((currentIndex) =>
        moveSelection(currentIndex, direction, loadState.items.length),
      );
      return;
    }

    if (key.return) {
      setShowDetail(true);
    }
  });

  const selectedItem =
    loadState.status === 'ready' ? loadState.items[selectedIndex] : undefined;

  return (
    <Box flexDirection="column" gap={1}>
      <Text bold>Bun TUI Template</Text>
      {loadState.status === 'loading' && <Text>Loading items...</Text>}
      {loadState.status === 'empty' && <Text>No items found.</Text>}
      {loadState.status === 'failed' && (
        <Text color="red">Failed to load items: {loadState.message}</Text>
      )}
      {loadState.status === 'ready' && (
        <ItemList items={loadState.items} selectedIndex={selectedIndex} />
      )}
      {showDetail && selectedItem && <ItemDetail item={selectedItem} />}
      <Text dimColor>↑/↓ Move Enter Select r Reload q Quit</Text>
    </Box>
  );
}
