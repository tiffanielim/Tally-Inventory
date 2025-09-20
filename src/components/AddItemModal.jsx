'use client';

import { useEffect } from 'react';
import AddItemForm from './AddItemForm';

export default function AddItemModal({ open, onClose, onCreated }) {
  // close on ESC
  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      onClick={onClose} // closes modal on backdrop click
    >
      <div className="absolute inset-0 bg-black/40" />
      <div
        className="relative bg-white w-full max-w-lg rounded-xl shadow-xl border border-gray-200 p-5"
        onClick={(e) => e.stopPropagation()} // prevent backdrop close
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-900">Add New Material</h2>
          <button onClick={onClose} className="p-2 rounded hover:bg-gray-100" aria-label="Close">✕</button>
        </div>

        <AddItemForm
          onCreated={(created) => {
            onCreated?.(created); // parent (MaterialsClient) will merge to state
            onClose?.(); // close the modal after successful add
          }}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}
