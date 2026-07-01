import type { Grid, GridNode } from '../types/node';
import { getUnvisitedNeighbors } from './grid';

/**
 * Breadth-First Search using a FIFO queue.
 * Returns nodes in the exact order they were visited.
 * If the end is unreachable, returns all nodes explored before stopping.
 */
export function bfs(
  grid: Grid,
  startNode: GridNode,
  endNode: GridNode,
): GridNode[] {
  const visitedNodesInOrder: GridNode[] = [];
  const queue: GridNode[] = [startNode];

  startNode.distance = 0;
  startNode.isVisited = true;
  visitedNodesInOrder.push(startNode);

  while (queue.length > 0) {
    const currentNode = queue.shift()!;

    if (currentNode.isEnd) {
      return visitedNodesInOrder;
    }

    const neighbors = getUnvisitedNeighbors(currentNode, grid);

    for (const neighbor of neighbors) {
      if (neighbor.isVisited) continue;

      neighbor.isVisited = true;
      neighbor.distance = currentNode.distance + 1;
      neighbor.previousNode = currentNode;
      visitedNodesInOrder.push(neighbor);
      queue.push(neighbor);
    }
  }

  return visitedNodesInOrder;
}
