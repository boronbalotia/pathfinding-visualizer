import { useCallback, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import type { Grid, GridNode } from '../types/node';
import { ROWS, COLS } from '../types/node';
import {
  delay,
  MAZE_ANIMATION_MS,
  PATH_ANIMATION_MS,
  VISITED_ANIMATION_MS,
} from '../utils/animations';
import { bfs } from '../utils/bfs';
import { dijkstra } from '../utils/dijkstra';
import { getShortestPath } from '../utils/getShortestPath';
import {
  clearPathfindingState,
  cloneGrid,
  getEndNode,
  getStartNode,
} from '../utils/grid';
import { generateRecursiveDivisionMaze } from '../utils/recursiveDivisionMaze';
import type { Algorithm } from '../components/ControlDashboard';

type AnimationPhase = 'idle' | 'maze' | 'pathfinding' | 'path';

export function useGridAnimations(
  grid: Grid,
  setGrid: Dispatch<SetStateAction<Grid>>,
) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationPhase, setAnimationPhase] = useState<AnimationPhase>('idle');
  const runIdRef = useRef(0);

  const beginAnimation = useCallback((phase: AnimationPhase) => {
    runIdRef.current += 1;
    setIsAnimating(true);
    setAnimationPhase(phase);
    return runIdRef.current;
  }, []);

  const endAnimation = useCallback(() => {
    setIsAnimating(false);
    setAnimationPhase('idle');
  }, []);

  const isRunCancelled = useCallback(
    (runId: number) => runId !== runIdRef.current,
    [],
  );

  const clearGrid = useCallback(() => {
    if (isAnimating) return;

    setGrid((current) =>
      current.map((row) =>
        row.map((node) => ({
          ...node,
          isWall: false,
          isVisited: false,
          isShortestPath: false,
          distance: Infinity,
          previousNode: null,
        })),
      ),
    );
  }, [isAnimating, setGrid]);

  const animateVisitedNodes = useCallback(
    async (runId: number, visitedInOrder: GridNode[]) => {
      for (const node of visitedInOrder) {
        if (isRunCancelled(runId)) return false;

        await delay(VISITED_ANIMATION_MS);
        if (isRunCancelled(runId)) return false;

        setGrid((current) => {
          const next = current.map((row) => row.map((cell) => ({ ...cell })));
          next[node.row][node.col].isVisited = true;
          return next;
        });

        if (node.isEnd) break;
      }

      return true;
    },
    [isRunCancelled, setGrid],
  );

  const animateShortestPath = useCallback(
    async (runId: number, endNode: GridNode) => {
      const path = getShortestPath(endNode);
      if (path.length === 0) return;

      for (const pathNode of path) {
        if (pathNode.isStart || pathNode.isEnd) continue;
        if (isRunCancelled(runId)) return;

        await delay(PATH_ANIMATION_MS);
        if (isRunCancelled(runId)) return;

        setGrid((current) => {
          const next = current.map((row) => row.map((cell) => ({ ...cell })));
          next[pathNode.row][pathNode.col].isShortestPath = true;
          return next;
        });
      }
    },
    [isRunCancelled, setGrid],
  );

  const visualizeAlgorithm = useCallback(
    async (algorithm: Algorithm) => {
      if (isAnimating) return;

      const startNode = getStartNode(grid);
      const endNode = getEndNode(grid);
      if (!startNode || !endNode) return;

      const runId = beginAnimation('pathfinding');

      const workingGrid = cloneGrid(grid);
      const workingStart = workingGrid[startNode.row][startNode.col];
      const workingEnd = workingGrid[endNode.row][endNode.col];
      clearPathfindingState(workingGrid);

      setGrid((current) => {
        const next = current.map((row) => row.map((node) => ({ ...node })));
        clearPathfindingState(next);
        return next;
      });

      await delay(0);
      if (isRunCancelled(runId)) {
        endAnimation();
        return;
      }

      const visitedInOrder =
        algorithm === 'dijkstra'
          ? dijkstra(workingGrid, workingStart, workingEnd)
          : bfs(workingGrid, workingStart, workingEnd);

      setAnimationPhase('pathfinding');
      const completed = await animateVisitedNodes(runId, visitedInOrder);
      if (!completed || isRunCancelled(runId)) {
        endAnimation();
        return;
      }

      setAnimationPhase('path');
      await animateShortestPath(runId, workingEnd);

      if (!isRunCancelled(runId)) {
        endAnimation();
      }
    },
    [
      animateShortestPath,
      animateVisitedNodes,
      beginAnimation,
      endAnimation,
      grid,
      isAnimating,
      isRunCancelled,
      setGrid,
    ],
  );

  const generateMaze = useCallback(async () => {
    if (isAnimating) return;

    const startNode = getStartNode(grid);
    const endNode = getEndNode(grid);
    if (!startNode || !endNode) return;

    const runId = beginAnimation('maze');

    setGrid((current) =>
      current.map((row) =>
        row.map((node) => ({
          ...node,
          isWall: false,
          isVisited: false,
          isShortestPath: false,
          distance: Infinity,
          previousNode: null,
        })),
      ),
    );

    const walls = generateRecursiveDivisionMaze(
      ROWS,
      COLS,
      { row: startNode.row, col: startNode.col },
      { row: endNode.row, col: endNode.col },
    );

    for (const wall of walls) {
      if (isRunCancelled(runId)) {
        endAnimation();
        return;
      }

      await delay(MAZE_ANIMATION_MS);

      if (isRunCancelled(runId)) {
        endAnimation();
        return;
      }

      setGrid((current) => {
        const next = current.map((row) => row.map((cell) => ({ ...cell })));
        const cell = next[wall.row][wall.col];
        if (!cell.isStart && !cell.isEnd) {
          cell.isWall = true;
        }
        return next;
      });
    }

    if (!isRunCancelled(runId)) {
      endAnimation();
    }
  }, [beginAnimation, endAnimation, grid, isAnimating, isRunCancelled, setGrid]);

  const statusMessage =
    animationPhase === 'maze'
      ? 'Generating maze…'
      : animationPhase === 'pathfinding'
        ? 'Running pathfinding…'
        : animationPhase === 'path'
          ? 'Tracing shortest path…'
          : undefined;

  return {
    isAnimating,
    statusMessage,
    clearGrid,
    visualizeAlgorithm,
    generateMaze,
  };
}
