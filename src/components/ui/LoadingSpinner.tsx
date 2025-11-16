// src/components/ui/LoadingSpinner.tsx

/**
 * Full-screen loading spinner
 *
 * Displayed while Apollo query is in loading state.
 * Uses Tailwind's animate-spin utility.
 */
export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );
}
