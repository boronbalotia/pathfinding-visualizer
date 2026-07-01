export const VISITED_ANIMATION_MS = 15;
export const PATH_ANIMATION_MS = 18;
export const MAZE_ANIMATION_MS = 10;

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface CellPosition {
  row: number;
  col: number;
}
