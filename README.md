# Pathfinding Visualizer

Interactive grid-based pathfinding algorithm visualizer built with React, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

## Features

- 20×50 responsive grid with individual node cells
- Click-and-drag wall drawing and erasing
- Default start (green) and end (red) nodes
- Dijkstra and BFS as pure utility functions
- Shortest-path backtracking via `previousNode` references
- Animated visualization of visited nodes and final path
- Control dashboard with algorithm selector, Visualize, Generate Maze, and Clear Grid
- Recursive division maze generator with sequential wall animation
- Input locking during maze generation and pathfinding animations

## Project structure

```
src/
  components/
    ControlDashboard.tsx  # Top control panel
    Grid.tsx              # Grid container + mouse handlers
    Node.tsx              # Individual cell rendering
  hooks/
    useGridAnimations.ts  # Pathfinding + maze animation orchestration
  types/
    node.ts               # GridNode interface and constants
  utils/
    animations.ts         # Timing constants and delay helper
    grid.ts               # Grid creation and neighbor helpers
    dijkstra.ts           # Dijkstra's algorithm
    bfs.ts                # Breadth-first search
    getShortestPath.ts    # Path backtracking
    recursiveDivisionMaze.ts  # Maze wall generation
  App.tsx
```
