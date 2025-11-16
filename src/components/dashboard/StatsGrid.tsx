// src/components/dashboard/StatsGrid.tsx
import StatCard from './StatCard';

/**
 * Grid of statistic cards
 *
 * @param total - Total users (from API)
 * @param displayed - Currently visible users
 * @param deleted - Count of deleted users
 * @param darkMode - Current theme mode
 */
interface StatsGridProps {
  total: number;
  displayed: number;
  deleted: number;
  darkMode: boolean;
}

export default function StatsGrid({
  total,
  displayed,
  deleted,
  darkMode,
}: StatsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      <StatCard label="Total" value={total} darkMode={darkMode} />
      <StatCard label="Displayed" value={displayed} darkMode={darkMode} />
      <StatCard label="Deleted" value={deleted} darkMode={darkMode} color="red" />
    </div>
  );
}
