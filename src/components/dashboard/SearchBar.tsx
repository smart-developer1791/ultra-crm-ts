// src/components/dashboard/SearchBar.tsx
import { Search } from 'lucide-react';

/**
 * Standalone search bar (alternative to SearchAndSort)
 *
 * @param value - Current search input value
 * @param onChange - Callback when input changes
 * @param darkMode - Current theme mode
 */
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  darkMode: boolean;
}

export default function SearchBar({ value, onChange, darkMode }: SearchBarProps) {
  return (
    <div className="relative mb-8">
      <input
        type="text"
        placeholder="Search by name or email..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full pl-12 pr-4 py-3 rounded-xl text-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          darkMode
            ? 'bg-gray-800 text-white placeholder-gray-400'
            : 'bg-white text-gray-900 placeholder-gray-500 shadow-sm'
        }`}
      />
      <Search
        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
        aria-hidden="true"
      />
    </div>
  );
}
