// src/components/dashboard/UserCard.tsx
import ConfirmDialog from '@components/ui/ConfirmDialog';
import type { User } from '@shared/schema';

/**
 * User card component (mobile view)
 *
 * Displays user details in a card format with delete action.
 *
 * @param user - User object from GraphQL
 * @param darkMode - Current theme mode
 * @param onDelete - Callback to delete user by ID
 */
interface UserCardProps {
  user: User;
  darkMode: boolean;
  onDelete: (id: string) => void;
}

export default function UserCard({ user, darkMode, onDelete }: UserCardProps) {
  return (
    <div
      className={`rounded-xl p-5 shadow-md transition-all hover:shadow-xl ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      } cursor-pointer`}
    >
      {/* Header: Name + Username + ID */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-bold text-lg">{user.name}</h3>
          <p className="text-sm text-blue-500">@{user.username}</p>
        </div>
        <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full">
          ID: {user.id}
        </span>
      </div>

      {/* User details */}
      <div className="space-y-2 text-sm">
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Phone:</strong> {user.phone}
        </p>
        <p>
          <strong>Company:</strong> {user.company.name}
        </p>
        <p>
          <strong>City:</strong> {user.address.city}
        </p>
      </div>

      {/* Delete action */}
      <div className="mt-4">
        <ConfirmDialog onConfirm={() => onDelete(user.id)} />
      </div>
    </div>
  );
}
