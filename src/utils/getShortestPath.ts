import type { GridNode } from '../types/node';

/**
 * Backtracks from the end node using previousNode references
 * to reconstruct the shortest path from start to end.
 * Returns an empty array when the end was never reached.
 */
export function getShortestPath(endNode: GridNode): GridNode[] {
  if (endNode.distance === Infinity) {
    return [];
  }

  const path: GridNode[] = [];
  let current: GridNode | null = endNode;

  while (current !== null) {
    path.unshift(current);
    current = current.previousNode;
  }

  return path;
}

export function markShortestPath(path: GridNode[]): void {
  for (const node of path) {
    if (!node.isStart && !node.isEnd) {
      node.isShortestPath = true;
    }
  }
}
