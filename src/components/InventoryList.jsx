import InventoryCard from './InventoryCard';

export default function InventoryList({ items, onQuantityChange }) {
  if (!items.length) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-2">📦</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
        <p className="text-gray-600">Try a different search.</p>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {items.map(item => (
        <InventoryCard key={item.id} item={item} onQuantityChange={onQuantityChange} />
      ))}
    </div>
  );
}
