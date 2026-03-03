import { logColor } from './log-color';

export async function asyncDelay(
  milliseconds: number,
  verbose: boolean = false,
) {
  if (milliseconds <= 0) return;

  if (verbose) {
    logColor('Dealying time:', milliseconds);
  }

  await new Promise(resolve => setTimeout(resolve, milliseconds));
}
