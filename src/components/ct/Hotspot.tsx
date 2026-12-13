import { cn } from '../../lib/cn';

interface HotspotProps {
  x: number;
  y: number;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export function Hotspot({ x, y, label, isActive, onClick }: HotspotProps) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="absolute z-10 group -translate-x-1/2 -translate-y-1/2 focus:outline-none"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {/* الحلقة النابضة */}
      <span className={cn(
        "absolute inline-flex h-full w-full rounded-full opacity-75",
        isActive ? "animate-ping bg-accent" : "animate-pulse bg-dim/50"
      )} />
      
      {/* النقطة الأساسية */}
      <span className={cn(
        "relative inline-flex items-center justify-center rounded-full w-5 h-5 sm:w-6 sm:h-6 transition-all duration-300 shadow-out",
        isActive ? "bg-accent text-bg scale-110" : "bg-bg text-dim hover:scale-110 hover:text-accent"
      )}>
        <span className="text-[10px] font-bold">i</span>
      </span>

      {/* التلميح (Tooltip) */}
      <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-card text-text text-xs px-2 py-1 rounded shadow-out whitespace-nowrap pointer-events-none">
        {label}
      </span>
    </button>
  );
}
