// src/App.tsx
import { ApolloProvider } from '@apollo/client';
import { client } from '@lib/apollo';
import ToastProvider from '@components/ui/ToastProvider';
import Dashboard from '@components/dashboard/Dashboard';

/**
 * Root component of the application
 * 
 * Wraps the entire app with:
 * - ApolloProvider: GraphQL data layer
 * - ToastProvider: UI notifications (sonner)
 * - Dashboard: Main UI
 */
export default function App() {
  return (
    <ApolloProvider client={client}>
      <ToastProvider />
      <Dashboard />
    </ApolloProvider>
  );
}
