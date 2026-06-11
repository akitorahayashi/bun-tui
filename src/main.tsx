#!/usr/bin/env bun

import { render } from 'ink';
import { unconfiguredSource } from './items/unconfigured';
import { Screen } from './screen';

if (import.meta.main) {
  const app = render(<Screen source={unconfiguredSource} />, {
    alternateScreen: true,
  });

  await app.waitUntilExit();
}
