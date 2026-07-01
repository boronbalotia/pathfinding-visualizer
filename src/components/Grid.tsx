import { useCallback, useEffect, useRef, useState } from 'react';

import type { Grid } from '../types/node';

import { COLS, ROWS } from '../types/node';

import { createGrid } from '../utils/grid';

import Node from './Node';



interface GridProps {

  grid: Grid;

  onGridChange: (grid: Grid) => void;

  disabled?: boolean;

}



export default function GridComponent({

  grid,

  onGridChange,

  disabled = false,

}: GridProps) {

  const isMousePressedRef = useRef(false);

  const wallModeRef = useRef<'draw' | 'erase'>('draw');



  const applyWallToCell = useCallback(

    (row: number, col: number) => {

      if (disabled) return;



      const node = grid[row][col];

      if (node.isStart || node.isEnd) return;



      const shouldBeWall = wallModeRef.current === 'draw';

      if (node.isWall === shouldBeWall) return;



      onGridChange(

        grid.map((gridRow) =>

          gridRow.map((cell) => ({

            ...cell,

            isWall:

              cell.row === row && cell.col === col ? shouldBeWall : cell.isWall,

            isVisited: false,

            isShortestPath: false,

            distance: Infinity,

            previousNode: null,

          })),

        ),

      );

    },

    [disabled, grid, onGridChange],

  );



  const handleMouseDown = useCallback(

    (row: number, col: number) => {

      if (disabled) return;



      isMousePressedRef.current = true;

      const node = grid[row][col];

      wallModeRef.current = node.isWall ? 'erase' : 'draw';

      applyWallToCell(row, col);

    },

    [applyWallToCell, disabled, grid],

  );



  const handleMouseEnter = useCallback(

    (row: number, col: number) => {

      if (disabled || !isMousePressedRef.current) return;

      applyWallToCell(row, col);

    },

    [applyWallToCell, disabled],

  );



  const handleMouseUp = useCallback(() => {

    isMousePressedRef.current = false;

  }, []);



  useEffect(() => {

    window.addEventListener('mouseup', handleMouseUp);

    return () => window.removeEventListener('mouseup', handleMouseUp);

  }, [handleMouseUp]);



  useEffect(() => {

    if (disabled) {

      isMousePressedRef.current = false;

    }

  }, [disabled]);



  return (

    <div className="relative w-full max-w-[min(96vw,1200px)]">

      {disabled && (

        <div

          className="absolute inset-0 z-10 cursor-not-allowed rounded-lg bg-slate-950/20"

          aria-hidden="true"

        />

      )}



      <div

        role="grid"

        aria-rowcount={ROWS}

        aria-colcount={COLS}

        aria-disabled={disabled}

        className={`overflow-auto rounded-lg border border-slate-700 bg-slate-900 p-2 shadow-2xl transition-opacity ${

          disabled ? 'pointer-events-none opacity-90' : ''

        }`}

        onMouseLeave={handleMouseUp}

      >

        <div

          className="grid gap-px"

          style={{

            gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,

            gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,

          }}

        >

          {grid.map((row) =>

            row.map((node) => (

              <Node

                key={`${node.row}-${node.col}`}

                node={node}

                disabled={disabled}

                onMouseDown={handleMouseDown}

                onMouseEnter={handleMouseEnter}

              />

            )),

          )}

        </div>

      </div>

    </div>

  );

}



export function useGridState() {

  const [grid, setGrid] = useState<Grid>(() => createGrid());



  const resetGrid = useCallback(() => {

    setGrid(createGrid());

  }, []);



  return { grid, setGrid, resetGrid };

}

