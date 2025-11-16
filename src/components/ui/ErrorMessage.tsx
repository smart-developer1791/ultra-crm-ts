// src/components/ui/ErrorMessage.tsx

/**
 * Global error display component
 *
 * Shown when Apollo query fails (e.g., network error).
 * Centered full-screen message with red styling.
 *
 * @param message - Error message from GraphQL or network
 */
interface ErrorMessageProps {
  message: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-200 p-6 rounded-xl shadow-lg max-w-md">
        <h3 className="font-bold text-lg mb-2">Loading Error</h3>
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
}
