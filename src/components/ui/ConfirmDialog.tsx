// src/components/ui/ConfirmDialog.tsx
import { toast } from 'sonner';
import { Trash2 } from 'lucide-react';

/**
 * Confirm delete dialog using Sonner toast
 *
 * Renders a trash icon button. On click, shows a confirmation toast.
 * Deletion only happens if user clicks "Delete" in the toast.
 *
 * @param onConfirm - Callback executed on confirmed deletion
 */
interface ConfirmDialogProps {
  onConfirm: () => void;
}

export default function ConfirmDialog({ onConfirm }: ConfirmDialogProps) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation(); // Prevent row/card click from triggering

        toast.error('Delete user?', {
          action: {
            label: 'Delete',
            onClick: () => {
              onConfirm(); // Execute deletion
              toast.success('User deleted!');
            },
          },
          cancel: {
            label: 'Cancel',
            onClick: () => {
              toast.dismiss(); // Close toast without action
            },
          },
          onAutoClose: () => {}, // No action on timeout
          onDismiss: () => {},   // No action on cross click
        });
      }}
      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
      aria-label="Delete user"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
