import type { Grid, GridNode } from '../types/node';
import { getUnvisitedNeighbors } from './grid';

/**
 * Dijkstra's algorithm on an unweighted grid (each step costs 1).
 * Returns nodes in the exact order they were visited.
 * If the end is unreachable, returns all nodes explored before stopping.
 */
export function dijkstra(
  grid: Grid,
  startNode: GridNode,
  endNode: GridNode,
): GridNode[] {
  const visitedNodesInOrder: GridNode[] = [];

  startNode.distance = 0;
  const unvisited: GridNode[] = [];

  for (const row of grid) {
    for (const node of row) {
      if (!node.isWall) {
        unvisited.push(node);
      }
    }
  }

  while (unvisited.length > 0) {
    unvisited.sort((a, b) => a.distance - b.distance);
    const closestNode = unvisited.shift()!;

    if (closestNode.distance === Infinity) {
      break;
    }

    closestNode.isVisited = true;
    visitedNodesInOrder.push(closestNode);

    if (closestNode.isEnd) {
      return visitedNodesInOrder;
    }

    const neighbors = getUnvisitedNeighbors(closestNode, grid);

    for (const neighbor of neighbors) {
      if (neighbor.isVisited) continue;

      const newDistance = closestNode.distance + 1;

      if (newDistance < neighbor.distance) {
        neighbor.distance = newDistance;
        neighbor.previousNode = closestNode;
      }
    }
  }

  return visitedNodesInOrder;
}
