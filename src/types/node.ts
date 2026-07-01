export interface GridNode {
  row: number;
  col: number;
  isStart: boolean;
  isEnd: boolean;
  isWall: boolean;
  isVisited: boolean;
  isShortestPath: boolean;
  distance: number;
  previousNode: GridNode | null;
}

export type Grid = GridNode[][];

export const ROWS = 20;
export const COLS = 50;

export const DEFAULT_START = { row: 10, col: 5 };
export const DEFAULT_END = { row: 10, col: 44 };
