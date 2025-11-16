// src/api/queries.ts
import { gql } from '@apollo/client';

/**
 * GraphQL queries for user data
 *
 * Active: GET_USERS (client-side processing)
 * Future: GET_USERS_PAGINATED, GET_USERS_SORTED, GET_USER
 */

/* ===================== ACTIVE QUERIES ===================== */

/**
 * Fetch all users (used in current implementation)
 *
 * Client-side pagination, search, and sorting applied in Dashboard.
 */
export const GET_USERS = gql`
  query GetUsers {
    users {
      data {
        id
        name
        username
        email
        phone
        website
        company { name }
        address { city }
      }
    }
  }
`;

/* ==================== FUTURE QUERIES (TODO) ==================== */

/**
 * Fetch paginated users (server-side)
 *
 * @todo Use in useUsers() hook when scaling
 */
export const GET_USERS_PAGINATED = gql`
  query GetUsersPaginated($page: Int!, $limit: Int!) {
    users(options: { paginate: { page: $page, limit: $limit } }) {
      data {
        id
        name
        email
      }
    }
  }
`;

/**
 * Fetch sorted users (server-side)
 *
 * @todo Connect to sorting UI
 */
export const GET_USERS_SORTED = gql`
  query GetUsersSorted($field: String!, $order: SortOrder!) {
    users(options: { sort: { field: $field, order: $order } }) {
      data {
        id
        name
      }
    }
  }
`;

/**
 * Fetch single user by ID
 *
 * @todo Use in user detail/edit modal
 */
export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
      username
      email
      phone
      website
      company { name catchPhrase bs }
      address { street suite city zipcode geo { lat lng } }
    }
  }
`;
