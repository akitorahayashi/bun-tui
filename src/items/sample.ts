import type { ItemSource } from './source';

export const developmentSampleMarker = 'bun-tui:development-sample-source';

const sampleItems = [
  {
    description: 'First deterministic sample item.',
    id: developmentSampleMarker,
    label: 'Alpha',
  },
  {
    description: 'Second deterministic sample item.',
    id: 'bravo',
    label: 'Bravo',
  },
  {
    description: 'Third deterministic sample item.',
    id: 'charlie',
    label: 'Charlie',
  },
] as const;

export const sampleSource: ItemSource = {
  async load(signal) {
    await waitForSample(signal);

    return sampleItems;
  },
};

function waitForSample(signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, 100);

    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(signal.reason);
      },
      { once: true },
    );
  });
}
