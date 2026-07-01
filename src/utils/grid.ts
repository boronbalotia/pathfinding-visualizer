import {
  COLS,
  DEFAULT_END,
  DEFAULT_START,
  ROWS,
  type Grid,
  type GridNode,
} from '../types/node';

export function createNode(
  row: number,
  col: number,
  isStart = false,
  isEnd = false,
): GridNode {
  return {
    row,
    col,
    isStart,
    isEnd,
    isWall: false,
    isVisited: false,
    isShortestPath: false,
    distance: Infinity,
    previousNode: null,
  };
}

export function createGrid(
  rows = ROWS,
  cols = COLS,
  start = DEFAULT_START,
  end = DEFAULT_END,
): Grid {
  const grid: Grid = [];

  for (let row = 0; row < rows; row++) {
    const currentRow: GridNode[] = [];
    for (let col = 0; col < cols; col++) {
      const isStart = row === start.row && col === start.col;
      const isEnd = row === end.row && col === end.col;
      currentRow.push(createNode(row, col, isStart, isEnd));
    }
    grid.push(currentRow);
  }

  return grid;
}

export function cloneGrid(grid: Grid): Grid {
  const nodeMap = new Map<string, GridNode>();

  const cloned: Grid = grid.map((row) =>
    row.map((node) => {
      const clone = { ...node, previousNode: null };
      nodeMap.set(`${node.row},${node.col}`, clone);
      return clone;
    }),
  );

  for (const row of grid) {
    for (const node of row) {
      if (node.previousNode) {
        const clone = nodeMap.get(`${node.row},${node.col}`)!;
        clone.previousNode = nodeMap.get(
          `${node.previousNode.row},${node.previousNode.col}`,
        ) ?? null;
      }
    }
  }

  return cloned;
}

export function getStartNode(grid: Grid): GridNode | null {
  for (const row of grid) {
    for (const node of row) {
      if (node.isStart) return node;
    }
  }
  return null;
}

export function getEndNode(grid: Grid): GridNode | null {
  for (const row of grid) {
    for (const node of row) {
      if (node.isEnd) return node;
    }
  }
  return null;
}

export function clearPathfindingState(grid: Grid): void {
  for (const row of grid) {
    for (const node of row) {
      node.isVisited = false;
      node.isShortestPath = false;
      node.distance = Infinity;
      node.previousNode = null;
    }
  }
}

const DIRECTIONS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
] as const;

export function getUnvisitedNeighbors(node: GridNode, grid: Grid): GridNode[] {
  const neighbors: GridNode[] = [];

  for (const [dRow, dCol] of DIRECTIONS) {
    const newRow = node.row + dRow;
    const newCol = node.col + dCol;

    if (
      newRow >= 0 &&
      newRow < grid.length &&
      newCol >= 0 &&
      newCol < grid[0].length
    ) {
      const neighbor = grid[newRow][newCol];
      if (!neighbor.isWall) {
        neighbors.push(neighbor);
      }
    }
  }

  return neighbors;
}

export function isValidGridIndex(grid: Grid, row: number, col: number): boolean {
  return row >= 0 && row < grid.length && col >= 0 && col < grid[0].length;
}
