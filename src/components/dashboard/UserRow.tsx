// src/components/dashboard/UserRow.tsx
import ConfirmDialog from '@components/ui/ConfirmDialog';
import type { User } from '@shared/schema';

/**
 * Table row for a single user (desktop view)
 *
 * @param user - User object from GraphQL
 * @param darkMode - Current theme mode
 * @param onDelete - Callback to delete user by ID
 */
interface UserRowProps {
  user: User;
  darkMode: boolean;
  onDelete: (id: string) => void;
}

export default function UserRow({ user, darkMode, onDelete }: UserRowProps) {
  return (
    <tr
      className={`hover:${
        darkMode ? 'bg-gray-700' : 'bg-gray-50'
      } transition-all duration-200 cursor-pointer`}
    >
      <td className="px-6 py-4 whitespace-nowrap font-medium">{user.id}</td>
      <td className="px-6 py-4 font-medium">{user.name}</td>
      <td className="px-6 py-4 text-sm text-blue-500">@{user.username}</td>
      <td className="px-6 py-4 text-sm">{user.email}</td>
      <td className="px-6 py-4 text-sm">{user.phone}</td>
      <td className="px-6 py-4 text-sm font-medium">{user.company.name}</td>
      <td className="px-6 py-4 text-sm">{user.address.city}</td>
      <td className="px-6 py-4">
        <ConfirmDialog onConfirm={() => onDelete(user.id)} />
      </td>
    </tr>
  );
}
