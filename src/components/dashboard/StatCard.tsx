// src/components/dashboard/StatCard.tsx

/**
 * Single statistic card
 *
 * @param label - Stat label (e.g., "Total")
 * @param value - Numeric value to display
 * @param darkMode - Current theme mode
 * @param color - Card color theme ('blue' | 'red')
 */
interface StatCardProps {
  label: string;
  value: number;
  darkMode: boolean;
  color?: 'blue' | 'red';
}

export default function StatCard({
  label,
  value,
  darkMode,
  color = 'blue',
}: StatCardProps) {
  const colors = {
    blue: darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-50 text-blue-700',
    red: darkMode ? 'bg-red-900 text-red-300' : 'bg-red-50 text-red-700',
  };

  const bgClasses = colors[color] || colors.blue;

  return (
    <div
      className={`p-5 rounded-xl transition-all hover:scale-105 ${bgClasses} cursor-pointer`}
    >
      <p className="text-sm opacity-80">{label}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}
