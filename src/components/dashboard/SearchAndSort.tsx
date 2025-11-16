// src/components/dashboard/SearchAndSort.tsx
import { Search, ArrowUpDown } from 'lucide-react';

/**
 * Search input and sort controls
 *
 * @param search - Current search query
 * @param onSearch - Callback for search input change
 * @param sortField - Current sort field ('name' | 'email')
 * @param sortOrder - Current sort order ('asc' | 'desc')
 * @param onSort - Callback to change sort field
 * @param darkMode - Current theme mode
 */
interface SearchAndSortProps {
  search: string;
  onSearch: (value: string) => void;
  sortField: 'name' | 'email';
  sortOrder: 'asc' | 'desc';
  onSort: (field: 'name' | 'email') => void;
  darkMode: boolean;
}

export default function SearchAndSort({
  search,
  onSearch,
  sortField,
  sortOrder,
  onSort,
  darkMode,
}: SearchAndSortProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Search input */}
      <div className="relative flex-1">
        <input
          type="text"
          placeholder="Search by name, email, phone..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className={`w-full pl-10 pr-4 py-2 rounded-lg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            darkMode
              ? 'bg-gray-800 text-white placeholder-gray-400'
              : 'bg-white text-gray-900 placeholder-gray-500 shadow-sm'
          }`}
        />
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
          aria-hidden="true"
        />
      </div>

      {/* Sort by name */}
      <button
        onClick={() => onSort('name')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          sortField === 'name'
            ? 'bg-blue-500 text-white'
            : darkMode
            ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        <ArrowUpDown className="w-4 h-4" />
        Name {sortField === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
      </button>

      {/* Sort by email */}
      <button
        onClick={() => onSort('email')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          sortField === 'email'
            ? 'bg-blue-500 text-white'
            : darkMode
            ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        <ArrowUpDown className="w-4 h-4" />
        Email {sortField === 'email' && (sortOrder === 'asc' ? '↑' : '↓')}
      </button>
    </div>
  );
}
