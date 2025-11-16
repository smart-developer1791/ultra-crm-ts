// src/components/dashboard/UserCards.tsx
import UserCard from './UserCard';
import type { User } from '@shared/schema';

/**
 * Grid of user cards (mobile/responsive view)
 *
 * Renders a vertical list of UserCard components.
 *
 * @param users - Array of users to display
 * @param darkMode - Current theme mode
 * @param onDelete - Callback to delete user by ID
 */
interface UserCardsProps {
  users: User[];
  darkMode: boolean;
  onDelete: (id: string) => void;
}

export default function UserCards({ users, darkMode, onDelete }: UserCardsProps) {
  return (
    <div className="space-y-4">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          darkMode={darkMode}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
