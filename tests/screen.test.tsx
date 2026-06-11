import { afterEach, describe, expect, test } from 'bun:test';
import { cleanup, render } from 'ink-testing-library';
import type { Item, ItemSource } from '../src/items/source';
import { Screen } from '../src/screen';

const items: readonly Item[] = [
  {
    description: 'First item description.',
    id: 'alpha',
    label: 'Alpha',
  },
  {
    description: 'Second item description.',
    id: 'bravo',
    label: 'Bravo',
  },
];

afterEach(() => {
  cleanup();
});

describe('TUI screen', () => {
  test('shows loading and then the loaded items', async () => {
    const source = createResolvedSource(items);
    const view = render(<Screen source={source} />);

    expect(view.lastFrame()).toContain('Loading items...');

    await waitForFrame(view.lastFrame, 'Alpha');

    expect(view.lastFrame()).toContain('> Alpha');
    expect(view.lastFrame()).toContain('Bravo');
  });

  test('moves selection and reveals selected item details', async () => {
    const view = render(<Screen source={createResolvedSource(items)} />);
    await waitForFrame(view.lastFrame, 'Alpha');

    view.stdin.write('\u001B[B');
    await waitForFrame(view.lastFrame, '> Bravo');

    view.stdin.write('\r');
    await waitForFrame(view.lastFrame, 'Second item description.');

    expect(view.lastFrame()).toContain('Selected item');
  });

  test('shows an explicit empty state', async () => {
    const view = render(<Screen source={createResolvedSource([])} />);

    await waitForFrame(view.lastFrame, 'No items found.');
  });

  test('shows an explicit failure state', async () => {
    const source: ItemSource = {
      async load() {
        throw new Error('Source unavailable.');
      },
    };
    const view = render(<Screen source={source} />);

    await waitForFrame(
      view.lastFrame,
      'Failed to load items: Source unavailable.',
    );
  });

  test('aborts the previous load before reloading', async () => {
    const signals: AbortSignal[] = [];
    const source = createPendingSource(signals);
    const view = render(<Screen source={source} />);
    await waitFor(() => signals.length === 1);

    view.stdin.write('r');
    await waitFor(() => signals.length === 2);

    expect(signals[0]?.aborted).toBe(true);
    expect(signals[1]?.aborted).toBe(false);
  });

  test('aborts the active load when quitting', async () => {
    const signals: AbortSignal[] = [];
    const view = render(<Screen source={createPendingSource(signals)} />);
    await waitFor(() => signals.length === 1);

    view.stdin.write('q');
    await waitFor(() => signals[0]?.aborted === true);
  });
});

function createResolvedSource(itemsToLoad: readonly Item[]): ItemSource {
  return {
    async load() {
      return itemsToLoad;
    },
  };
}

function createPendingSource(signals: AbortSignal[]): ItemSource {
  return {
    load(signal) {
      signals.push(signal);

      return new Promise((_, reject) => {
        signal.addEventListener('abort', () => reject(signal.reason), {
          once: true,
        });
      });
    },
  };
}

async function waitForFrame(
  lastFrame: () => string | undefined,
  text: string,
): Promise<void> {
  await waitFor(() => lastFrame()?.includes(text) === true);
}

async function waitFor(assertion: () => boolean): Promise<void> {
  const timeoutAt = Date.now() + 1000;

  while (!assertion()) {
    if (Date.now() >= timeoutAt) {
      throw new Error('Timed out waiting for TUI update.');
    }

    await Bun.sleep(5);
  }
}
