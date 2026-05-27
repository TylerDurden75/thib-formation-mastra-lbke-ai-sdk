export function runScript(label: string, fn: () => Promise<void>): void {
  fn().catch((error: unknown) => {
    console.error(`${label} failed:`, error);
    process.exit(1);
  });
}
