// src/components/dashboard/UserTable.tsx
import UserRow from './UserRow';
import type { User } from '@shared/schema';

/**
 * Full user table with sorting (desktop view)
 *
 * @param users - Array of users to display
 * @param darkMode - Current theme mode
 * @param onDelete - Callback to delete user by ID
 * @param sortField - Current sort field
 * @param sortOrder - Current sort order
 * @param onSort - Callback to change sort
 */
interface UserTableProps {
  users: User[];
  darkMode: boolean;
  onDelete: (id: string) => void;
  sortField: 'name' | 'email';
  sortOrder: 'asc' | 'desc';
  onSort: (field: 'name' | 'email') => void;
}

export default function UserTable({
  users,
  darkMode,
  onDelete,
  sortField,
  sortOrder,
  onSort,
}: UserTableProps) {
  return (
    <div
      className={`rounded-xl overflow-hidden shadow-lg ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}
    >
      <table className="w-full">
        <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <tr>
            <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
              ID
            </th>
            <th
              onClick={() => onSort('name')}
              className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              Name{' '}
              {sortField === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
              Username
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
              Email
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
              Phone
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
              Company
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
              City
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody
          className={`divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}
        >
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              darkMode={darkMode}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
