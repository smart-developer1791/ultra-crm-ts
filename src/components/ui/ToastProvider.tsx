// src/components/ui/ToastProvider.tsx
'use client';

import { Toaster } from 'sonner';

/**
 * Sonner toast container
 *
 * MUST be included in the app root (App.tsx).
 * Renders all toast notifications globally.
 *
 * - position: top-center
 * - richColors: enhanced visual feedback
 * - closeButton: allows manual dismissal
 *
 * @see https://sonner.emilkowal.ski/
 */
export default function ToastProvider() {
  return <Toaster position="top-center" richColors closeButton />;
}
