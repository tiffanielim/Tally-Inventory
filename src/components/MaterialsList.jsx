// owns data & state in MaterialsClient.jsx

'use client';

import SearchBar from './SearchBar';
import InventoryCard from './InventoryCard';

export default function MaterialsList({
  items = [],
  loading = false,
  searchTerm = '',
  onSearchChange,
  onAddItem,
  onQuantityChange,
}) {
  const q = searchTerm.toLowerCase();
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(q) ||
    item.color.toLowerCase().includes(q) ||
    item.size.toLowerCase().includes(q)
  );

  return (
    <div className="h-full flex flex-col">
      {/* Search bar (Add button comes from parent via onAddItem) */}
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
        onAddItem={onAddItem}
      />

      {/* Main content area */}
      <div className="flex-1 p-6 overflow-auto">
        {/* Results summary */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            {loading
              ? 'Loading inventory…'
              : <>Showing {filteredItems.length} of {items.length} items{searchTerm && <> matching "{searchTerm}"</>}</>
            }
          </p>
        </div>

        {/* Items grid */}
        <div className="space-y-3">
          {!loading && filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <InventoryCard
                key={item.id}
                item={item}
                onQuantityChange={onQuantityChange}
              />
            ))
          ) : !loading ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg mb-2">📦</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No items found
              </h3>
              <p className="text-gray-600">
                {searchTerm
                  ? `No items match "${searchTerm}". Try a different search term.`
                  : 'No inventory items available.'
                }
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
