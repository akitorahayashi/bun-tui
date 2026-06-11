import type { ItemSource } from './source';

export const unconfiguredSourceMessage =
  'Production item source is not configured. Replace unconfiguredSource in src/main.tsx.';

export const unconfiguredSource: ItemSource = {
  async load() {
    throw new Error(unconfiguredSourceMessage);
  },
};
