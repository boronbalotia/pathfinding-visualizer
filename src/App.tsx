import { useState } from 'react';

import ControlDashboard, { type Algorithm } from './components/ControlDashboard';

import GridComponent, { useGridState } from './components/Grid';

import { useGridAnimations } from './hooks/useGridAnimations';



export default function App() {

  const { grid, setGrid } = useGridState();

  const [selectedAlgorithm, setSelectedAlgorithm] =

    useState<Algorithm>('dijkstra');



  const {

    isAnimating,

    statusMessage,

    clearGrid,

    visualizeAlgorithm,

    generateMaze,

  } = useGridAnimations(grid, setGrid);



  return (

    <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-4 py-8">

      <header className="text-center">

        <h1 className="text-3xl font-bold tracking-tight text-white">

          Pathfinding Visualizer

        </h1>

        <p className="mt-2 max-w-2xl text-sm text-slate-400">

          Click and drag to draw or erase walls. Green is start, red is end.

          Generate a maze, then visualize Dijkstra or BFS.

        </p>

      </header>



      <ControlDashboard

        algorithm={selectedAlgorithm}

        onAlgorithmChange={setSelectedAlgorithm}

        onVisualize={() => visualizeAlgorithm(selectedAlgorithm)}

        onClearGrid={clearGrid}

        onGenerateMaze={generateMaze}

        isAnimating={isAnimating}

        statusMessage={statusMessage}

      />



      <GridComponent

        grid={grid}

        onGridChange={setGrid}

        disabled={isAnimating}

      />

    </div>

  );

}

