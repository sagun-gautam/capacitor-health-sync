import { WebPlugin } from '@capacitor/core';

import type { CapacitorHealthSyncPlugin } from './definitions';

export class CapacitorHealthSyncWeb extends WebPlugin implements CapacitorHealthSyncPlugin {
  async echo(options: { value: string }): Promise<{ value: string }> {
    console.log('ECHO', options);
    return options;
  }
}
