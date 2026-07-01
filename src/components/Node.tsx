import type { GridNode } from '../types/node';



interface NodeProps {

  node: GridNode;

  disabled?: boolean;

  onMouseDown: (row: number, col: number) => void;

  onMouseEnter: (row: number, col: number) => void;

}



function getNodeClasses(node: GridNode, disabled: boolean): string {

  const base =

    'aspect-square w-full border border-slate-700/60 select-none transition-all duration-200 ease-out';



  if (node.isStart) {

    return `${base} bg-emerald-500 shadow-[inset_0_0_0_2px_rgba(255,255,255,0.35)] z-[2]`;

  }



  if (node.isEnd) {

    return `${base} bg-rose-500 shadow-[inset_0_0_0_2px_rgba(255,255,255,0.35)] z-[2]`;

  }



  if (node.isShortestPath) {

    return `${base} bg-yellow-300 ring-2 ring-yellow-100 shadow-[0_0_10px_rgba(250,204,21,0.85)] scale-[1.08] z-[1] animate-path-pulse`;

  }



  if (node.isVisited) {

    return `${base} bg-sky-400/90 shadow-[inset_0_0_8px_rgba(56,189,248,0.45)] animate-visited-pop`;

  }



  if (node.isWall) {

    return `${base} bg-slate-950`;

  }



  if (disabled) {

    return `${base} bg-slate-800`;

  }



  return `${base} bg-slate-800 hover:bg-slate-700/80`;

}



export default function Node({

  node,

  disabled = false,

  onMouseDown,

  onMouseEnter,

}: NodeProps) {

  return (

    <div

      role="gridcell"

      aria-label={

        node.isStart

          ? 'Start node'

          : node.isEnd

            ? 'End node'

            : node.isWall

              ? 'Wall'

              : 'Empty cell'

      }

      className={getNodeClasses(node, disabled)}

      onMouseDown={(event) => {

        if (disabled) return;

        event.preventDefault();

        onMouseDown(node.row, node.col);

      }}

      onMouseEnter={() => {

        if (disabled) return;

        onMouseEnter(node.row, node.col);

      }}

    />

  );

}

