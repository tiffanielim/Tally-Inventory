'use client';

import { useState } from 'react';
import { createItem } from '@/data/inventoryRepo'; //helper to insert into Supabase

const COLORS = ['Red', 'Black', 'White'];
const SIZES = ['S', 'M', 'L'];

export default function AddItemForm({ onCreated, onCancel }) {
    const [form, setForm] = useState({
        name: 'Gildan T-Shirt',
        color: 'Red',
        size: 'M',
        quantity: 0,
        packSize: 24,
        lowStockThreshold: 23,
        image: '/icons/MaterialsImages/red-tshirt.png',
        bg: '#F9FAFB',
        requiredPieces: ''
    });
    // UI state for network + error handling
    const [submitting, setSubmitting] = useState(false);
    const [err, setErr] = useState('');

    const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

    /**
   * Handles the "Add Item" button click.
   * 1. Prevents default form submission and sets loading state.
   * 2. Calls createItem(), which sends the new row to Supabase.
   * 3. Passes the returned row (with generated id, defaults, etc.)
   *    back up to the parent via onCreated() so the UI list updates.
   */
    const submit = async (e) => {
        e.preventDefault();
        setErr('');
        setSubmitting(true);
        try {
            const created = await createItem({
                ...form,
                requiredPieces: form.requiredPieces === '' ? null : Number(form.requiredPieces),
                quantity: Number(form.quantity),
                packSize: Number(form.packSize),
                lowStockThreshold: Number(form.lowStockThreshold),
            });
            onCreated?.(created); // we forward it to the MaterialsClient aka what renders the add form
        } catch (e) {
            console.error(e);
            setErr(e.message || 'Failed to add item');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={submit} className="space-y-3">
            {err && <div className="text-sm text-red-600">{err}</div>}

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Name</label>
                    <input
                        required
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Gildan T-Shirt"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Color</label>
                    <select
                        value={form.color}
                        onChange={(e) => {
                            const color = e.target.value;
                            update('color', color);
                            // swap default image/bg based on color
                            if (color === 'White') {
                                update('image', '/icons/MaterialsImages/white-tshirt.png'); update('bg', '#1F2937');
                            }
                            if (color === 'Black') {
                                update('image', '/icons/MaterialsImages/black-tshirt.png'); update('bg', '#F9FAFB');
                            }
                            if (color === 'Red') {
                                update('image', '/icons/MaterialsImages/red-tshirt.png'); update('bg', '#F9FAFB');
                            }
                        }}
                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                    >
                        {COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Size</label>
                    <select
                        value={form.size}
                        onChange={(e) => update('size', e.target.value)}
                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                    >
                        {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Quantity</label>
                    <input
                        type="number" min="0"
                        value={form.quantity}
                        onChange={(e) => update('quantity', e.target.value)}
                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Pack Size</label>
                    <input
                        type="number" min="1"
                        value={form.packSize}
                        onChange={(e) => update('packSize', e.target.value)}
                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Low Stock Threshold</label>
                    <input
                        type="number" min="0"
                        value={form.lowStockThreshold}
                        onChange={(e) => update('lowStockThreshold', e.target.value)}
                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                    />
                </div>

                <div className="col-span-2">
                    <label className="block text-xs font-medium text-gray-700 mb-1">Image Path</label>
                    <input
                        value={form.image}
                        onChange={(e) => update('image', e.target.value)}
                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                        placeholder="/icons/MaterialsImages/red-tshirt.png"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Background Hex</label>
                    <input
                        value={form.bg}
                        onChange={(e) => update('bg', e.target.value)}
                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                        placeholder="#F9FAFB"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Required Pieces (optional)</label>
                    <input
                        type="number" min="0"
                        value={form.requiredPieces}
                        onChange={(e) => update('requiredPieces', e.target.value)}
                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                        placeholder="(defaults to pack size)"
                    />
                </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-3 py-2 text-sm rounded-md border border-gray-300 hover:bg-gray-50"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={submitting}
                    className="px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
                >
                    {submitting ? 'Adding…' : 'Add Item'}
                </button>
            </div>
        </form>
    );
}
