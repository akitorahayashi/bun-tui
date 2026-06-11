export interface Item {
  description: string;
  id: string;
  label: string;
}

export interface ItemSource {
  load(signal: AbortSignal): Promise<readonly Item[]>;
}
