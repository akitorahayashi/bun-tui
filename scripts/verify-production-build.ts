import { developmentSampleMarker } from '../src/items/sample';
import { unconfiguredSourceMessage } from '../src/items/unconfigured';

const binaryPath = Bun.argv[2];

if (!binaryPath) {
  throw new Error('Production binary path is required.');
}

const binary = await Bun.file(binaryPath).text();

if (binary.includes(developmentSampleMarker)) {
  throw new Error(`Development sample source is present in ${binaryPath}.`);
}

if (!binary.includes(unconfiguredSourceMessage)) {
  throw new Error(`Production source is not present in ${binaryPath}.`);
}

process.stdout.write(`Verified production composition in ${binaryPath}.\n`);
