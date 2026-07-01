import type { CellPosition } from './animations';

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Recursive division maze generator.
 * Returns wall cells in the order they should be placed for animation.
 * Each division adds a wall with a single passage, guaranteeing a solvable maze.
 */
export function generateRecursiveDivisionMaze(
  rows: number,
  cols: number,
  start: CellPosition,
  end: CellPosition,
): CellPosition[] {
  const walls: CellPosition[] = [];
  const wallKeys = new Set<string>();

  const isProtected = (row: number, col: number): boolean =>
    (row === start.row && col === start.col) ||
    (row === end.row && col === end.col);

  const addWall = (row: number, col: number): void => {
    if (isProtected(row, col)) return;

    const key = `${row},${col}`;
    if (wallKeys.has(key)) return;

    wallKeys.add(key);
    walls.push({ row, col });
  };

  const divide = (
    rowStart: number,
    rowEnd: number,
    colStart: number,
    colEnd: number,
  ): void => {
    const height = rowEnd - rowStart + 1;
    const width = colEnd - colStart + 1;

    if (height < 2 || width < 2) return;

    const horizontal =
      height > width || (height === width && Math.random() < 0.5);

    if (horizontal) {
      if (height < 3) return;

      const wallRow = randomInt(rowStart + 1, rowEnd - 1);
      const passageCol = randomInt(colStart, colEnd);

      for (let col = colStart; col <= colEnd; col++) {
        if (col === passageCol) continue;
        addWall(wallRow, col);
      }

      divide(rowStart, wallRow - 1, colStart, colEnd);
      divide(wallRow + 1, rowEnd, colStart, colEnd);
    } else {
      if (width < 3) return;

      const wallCol = randomInt(colStart + 1, colEnd - 1);
      const passageRow = randomInt(rowStart, rowEnd);

      for (let row = rowStart; row <= rowEnd; row++) {
        if (row === passageRow) continue;
        addWall(row, wallCol);
      }

      divide(rowStart, rowEnd, colStart, wallCol - 1);
      divide(rowStart, rowEnd, wallCol + 1, colEnd);
    }
  };

  divide(0, rows - 1, 0, cols - 1);
  return walls;
}
