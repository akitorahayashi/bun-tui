#!/usr/bin/env bun

import { render } from 'ink';
import { sampleSource } from './items/sample';
import { Screen } from './screen';

if (import.meta.main) {
  const app = render(<Screen source={sampleSource} />, {
    alternateScreen: true,
  });

  await app.waitUntilExit();
}
