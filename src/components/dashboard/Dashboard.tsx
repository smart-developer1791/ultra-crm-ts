// src/components/dashboard/Dashboard.tsx
import { useState, useMemo, useEffect } from 'react';
import { useUsers } from '@hooks/useUsers';
import type { User } from '@shared/schema';

import Header from '@components/dashboard/Header';
import SearchAndSort from '@components/dashboard/SearchAndSort';
import StatsGrid from '@components/dashboard/StatsGrid';
import UserTable from '@components/dashboard/UserTable';
import UserCards from '@components/dashboard/UserCards';
import Pagination from '@components/dashboard/Pagination';
import LoadingSpinner from '@components/ui/LoadingSpinner';
import ErrorMessage from '@components/ui/ErrorMessage';

/**
 * Main Dashboard component
 *
 * Fetches user data via Apollo Client, handles:
 * - Client-side search, sorting, pagination
 * - Dark mode toggle
 * - User deletion with confirmation toast
 * - Responsive layout (table on desktop, cards on mobile)
 *
 * @returns JSX.Element - Full dashboard UI
 */
const LIMIT = 5; // Items per page

export default function Dashboard() {
  // Apollo query hook to fetch all users
  const { data, loading, error } = useUsers();

  // UI state
  const [darkMode, setDarkMode] = useState(false); // Theme toggle
  const [search, setSearch] = useState('');         // Search query
  const [sortField, setSortField] = useState<'name' | 'email'>('name'); // Sort column
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');     // Sort direction
  const [page, setPage] = useState(1);             // Current page
  const [allUsers, setAllUsers] = useState<User[]>([]); // Local mutable user list

  /**
   * Initialize local user state when data is fetched
   *
   * Required because:
   * - We need to mutate the list (delete users)
   * - GraphQL data is read-only
   *
   * @note ESLint rule disabled: setState in effect is acceptable for data sync
   */
  useEffect(() => {
    if (data?.users.data) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAllUsers(data.users.data);
    }
  }, [data]);

  /**
   * Filter and sort users based on search and sort state
   *
   * Uses useMemo to avoid recalculating on every render
   * Case-insensitive search on name, email, phone
   */
  const filteredAndSorted = useMemo(() => {
    const result = [...allUsers].filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.phone.includes(search)
    );

    // Sort by selected field and order
    result.sort((a, b) => {
      const aVal = a[sortField].toLowerCase();
      const bVal = b[sortField].toLowerCase();
      return sortOrder === 'asc'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    });

    return result;
  }, [allUsers, search, sortField, sortOrder]);

  // Total filtered items (for pagination)
  const totalFiltered = filteredAndSorted.length;

  /**
   * Paginate filtered users
   *
   * Slices the array based on current page and LIMIT
   */
  const processedUsers = useMemo(() => {
    const start = (page - 1) * LIMIT;
    return filteredAndSorted.slice(start, start + LIMIT);
  }, [filteredAndSorted, page]);

  // Stats calculations
  const originalCount = data?.users.data.length ?? 0;
  const deletedCount = originalCount - allUsers.length;

  /**
   * Delete user by ID
   *
   * Updates local state and adjusts page if needed
   * Confirmation handled in ConfirmDialog via sonner toast
   */
  const handleDelete = (id: string) => {
    setAllUsers((prev) => prev.filter((u) => u.id !== id));

    // Go to previous page if current page becomes empty
    if (processedUsers.length === 1 && page > 1) {
      setPage(page - 1);
    }
  };

  /**
   * Update search query and reset to first page
   */
  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  /**
   * Toggle sort field or order
   *
   * Clicking same field toggles asc/desc
   * New field defaults to asc
   */
  const handleSort = (field: 'name' | 'email') => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
    setPage(1); // Reset pagination on sort
  };

  // Loading state
  if (loading) return <LoadingSpinner />;

  // Error state
  if (error) return <ErrorMessage message={error.message} />;

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
      }`}
    >
      {/* Header with branding and dark mode toggle */}
      <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and sort controls */}
        <SearchAndSort
          search={search}
          onSearch={handleSearch}
          sortField={sortField}
          sortOrder={sortOrder}
          onSort={handleSort}
          darkMode={darkMode}
        />

        {/* Statistics grid */}
        <StatsGrid
          total={originalCount}
          displayed={processedUsers.length}
          deleted={deletedCount}
          darkMode={darkMode}
        />

        {/* Desktop: Table view */}
        <div className="hidden lg:block">
          <UserTable
            users={processedUsers}
            darkMode={darkMode}
            onDelete={handleDelete}
            sortField={sortField}
            sortOrder={sortOrder}
            onSort={handleSort}
          />
        </div>

        {/* Mobile: Card view */}
        <div className="lg:hidden">
          <UserCards
            users={processedUsers}
            darkMode={darkMode}
            onDelete={handleDelete}
          />
        </div>

        {/* Pagination controls */}
        <Pagination
          page={page}
          total={totalFiltered}
          limit={LIMIT}
          onPageChange={setPage}
        />
      </main>
    </div>
  );
}