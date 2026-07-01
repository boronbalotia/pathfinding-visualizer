export type Algorithm = 'dijkstra' | 'bfs';

interface ControlDashboardProps {
  algorithm: Algorithm;
  onAlgorithmChange: (algorithm: Algorithm) => void;
  onVisualize: () => void;
  onClearGrid: () => void;
  onGenerateMaze: () => void;
  isAnimating: boolean;
  statusMessage?: string;
}

export default function ControlDashboard({
  algorithm,
  onAlgorithmChange,
  onVisualize,
  onClearGrid,
  onGenerateMaze,
  isAnimating,
  statusMessage,
}: ControlDashboardProps) {
  const disabledClass =
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:pointer-events-none';

  return (
    <div className="w-full max-w-[min(96vw,1200px)] rounded-xl border border-slate-700 bg-slate-900/90 p-4 shadow-xl backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Controls
          </h2>
          {statusMessage && (
            <p className="mt-1 text-xs text-sky-400">{statusMessage}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            Algorithm
            <select
              value={algorithm}
              onChange={(event) =>
                onAlgorithmChange(event.target.value as Algorithm)
              }
              disabled={isAnimating}
              className={`rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-white outline-none transition focus:border-sky-500 ${disabledClass}`}
            >
              <option value="dijkstra">Dijkstra</option>
              <option value="bfs">BFS</option>
            </select>
          </label>

          <button
            type="button"
            onClick={onVisualize}
            disabled={isAnimating}
            className={`rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-500 ${disabledClass}`}
          >
            Visualize
          </button>

          <button
            type="button"
            onClick={onGenerateMaze}
            disabled={isAnimating}
            className={`rounded-md bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-500 ${disabledClass}`}
          >
            Generate Maze
          </button>

          <button
            type="button"
            onClick={onClearGrid}
            disabled={isAnimating}
            className={`rounded-md border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 ${disabledClass}`}
          >
            Clear Grid
          </button>
        </div>
      </div>
    </div>
  );
}
