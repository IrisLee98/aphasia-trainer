interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  color?: 'primary' | 'success' | 'warning' | 'danger';
  showPercent?: boolean;
  height?: 'sm' | 'md';
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  color = 'primary',
  showPercent = true,
  height = 'md',
}: ProgressBarProps) {
  const pct = max > 0 ? Math.min(Math.round((value / max) * 100), 100) : 0;

  const colorClasses = {
    primary: 'bg-primary-500',
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
  };

  const heightClasses = {
    sm: 'h-2',
    md: 'h-4',
  };

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-xs text-gray-500 font-medium">{label}</span>}
          {showPercent && <span className="text-xs text-gray-400">{pct}%</span>}
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full ${heightClasses[height]} overflow-hidden`}>
        <div
          className={`${colorClasses[color]} ${heightClasses[height]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
