'use client';

import { useEffect, useState } from 'react';
import { updateQuantity } from '@/data/inventoryRepo';
import { supabase } from '@/lib/supabaseClient';
import HeaderBar from '@/components/HeaderBar';
import SearchBar from '@/components/SearchBar';
import InventoryList from '@/components/InventoryList';
import AddItemModal from '@/components/AddItemModal';

export default function MaterialsClient({ initialItems }) {
  const [items, setItems] = useState(initialItems || []);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const handleQuantityChange = async (id, newQty) => {

    setItems(prev => {
      const i = prev.findIndex(x => x.id === adapted.id);
      if (i === -1) return [adapted, ...prev];

      const copy = [...prev];
      copy[i] = adapted;
      return copy;
    });

    try {
      const updated = await updateQuantity(id, newQty);
      setItems(prev => prev.map(i => i.id === id ? updated : i));
    } catch (e) { console.error(e); }
  };

  useEffect(() => {
    const ch = supabase.channel('inv').on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'inventory_items' },
      ({ eventType, old, new: row }) => {
        if (eventType === 'DELETE') {
          setItems(prev => prev.filter(i => i.id !== old.id));
          return;
        }
        const adapted = {
          id: row.id, name: row.name, color: row.color, size: row.size,
          quantity: row.quantity, packSize: row.pack_size,
          lowStockThreshold: row.low_stock_threshold,
          image: row.image || undefined, bg: row.bg || undefined,
          requiredPieces: row.required_pieces || undefined,
          isBelowRequirement: row.is_below_requirement,
        };
        setItems(prev => {
          const i = prev.findIndex(x => x.id === adapted.id);
          if (i === -1) return [adapted, ...prev];
          const copy = [...prev]; copy[i] = adapted; return copy;
        });
      }
    ).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);

  const filtered = items.filter(it => {
    const q = searchTerm.toLowerCase();
    return it.name.toLowerCase().includes(q)
      || it.color.toLowerCase().includes(q)
      || it.size.toLowerCase().includes(q);
  });

  return (
    <div className="h-full flex flex-col">
      <HeaderBar />

      <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <div className="flex-1 max-w-lg">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onAddItem={() => setShowAdd(true)}
          />
        </div>
        <button
          className="ml-4 h-9 px-4 rounded-md bg-[#444EAA] text-white text-sm font-medium hover:opacity-90"
          onClick={() => setShowAdd(true)}
        >
          + Add New
        </button>
      </div>

      <AddItemModal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        onCreated={(created) =>
          setItems(prev => {
            const exists = prev.some(i => i.id === created.id);
            return exists ? prev : [created, ...prev];
          })
        }
      />

      <div className="flex-1 p-6 overflow-auto">
        <p className="mb-4 text-sm text-gray-600">
          Showing {filtered.length} of {items.length} items
          {searchTerm && <> matching “{searchTerm}”</>}
        </p>
        <InventoryList items={filtered} onQuantityChange={handleQuantityChange} />
      </div>
    </div>
  );
}
