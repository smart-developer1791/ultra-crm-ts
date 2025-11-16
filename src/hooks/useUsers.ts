// src/hooks/useUsers.ts
import { useQuery } from '@apollo/client';
import { GET_USERS } from '@api/queries';
import type { UsersPage } from '@shared/schema';

/**
 * Custom hook to fetch all users
 *
 * Currently uses client-side pagination and filtering.
 * Server-side pagination/sorting will be added in future releases.
 *
 * @returns Apollo useQuery result with users data
 *
 * @todo Migrate to server-side pagination (use GET_USERS_PAGINATED)
 */
export const useUsers = () => {
  return useQuery<{ users: UsersPage }>(GET_USERS);
};
