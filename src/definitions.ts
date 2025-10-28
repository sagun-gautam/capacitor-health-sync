export interface CapacitorHealthSyncPlugin {
  echo(options: { value: string }): Promise<{ value: string }>;
}
