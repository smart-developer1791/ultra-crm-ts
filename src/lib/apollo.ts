// src/lib/apollo.ts
import { ApolloClient, InMemoryCache } from '@apollo/client';

/**
 * Apollo Client configuration
 * 
 * - URI is hardcoded for now (will be replaced with VITE_API_URL later)
 * - InMemoryCache for client-side caching
 * 
 * @see https://www.apollographql.com/docs/react/api/core/ApolloClient
 */
const API_URL = 'https://graphqlzero.almansi.me/api';

export const client = new ApolloClient({
  uri: API_URL,
  cache: new InMemoryCache(),
});
