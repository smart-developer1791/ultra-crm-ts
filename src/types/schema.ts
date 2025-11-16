// src/types/schema.ts

/**
 * GraphQL response schema types
 *
 * Defines the shape of data returned from the GraphQL API.
 * Used across the app for type safety with Apollo Client.
 */

/* ============================================================= */
/* === PAGINATION & SORTING (NOT USED YET — FUTURE RELEASE) === */
/* ============================================================= */

/**
 * Pagination options for server-side queries
 *
 * @todo Implement server-side pagination when user count > 100
 */
export interface PaginateOptions {
  page: number;
  limit: number;
}

/**
 * Sorting options for server-side queries
 *
 * @todo Implement server-side sorting for better performance
 */
export interface SortOptions {
  field: string;
  order: 'ASC' | 'DESC';
}

/**
 * Combined query options for paginated/sorted requests
 *
 * @todo Connect to GET_USERS_PAGINATED / GET_USERS_SORTED
 */
export interface PageQueryOptions {
  paginate?: PaginateOptions;
  sort?: SortOptions;
}

/* ============================================================= */
/* ====================== CORE OBJECTS ======================= */
/* ============================================================= */

/**
 * Geographic coordinates
 */
export interface Geo {
  lat: number;
  lng: number;
}

/**
 * User address
 */
export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

/**
 * User company information
 */
export interface Company {
  name: string;
  catchPhrase?: string;
  bs?: string;
}

/**
 * User entity (main data model)
 */
export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: Company;
  address: Address;
}

/**
 * Wrapper for users list response
 */
export interface UsersPage {
  data: User[];
}
