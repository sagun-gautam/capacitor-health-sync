import { registerPlugin } from '@capacitor/core';

import type { CapacitorHealthSyncPlugin } from './definitions';

const CapacitorHealthSync = registerPlugin<CapacitorHealthSyncPlugin>('CapacitorHealthSync', {
  web: () => import('./web').then((m) => new m.CapacitorHealthSyncWeb()),
});

export * from './definitions';
export { CapacitorHealthSync };
