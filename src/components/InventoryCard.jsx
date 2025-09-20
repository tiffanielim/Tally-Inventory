'use client';

import QuantityBox from './QuantityBox';

export default function InventoryCard({ item, onQuantityChange }) {

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        {/* Left: item info */}
        <div className="flex items-center space-x-3">
          <div
            className="w-12 h-12 rounded border border-gray-300 overflow-hidden flex items-center justify-center"
            style={{ backgroundColor: item.bg }}
          >
            <img
              src={item.image}
              alt={`${item.color} t-shirt`}
              className="object-contain w-10 h-10"
            />
          </div>

          <div>
            <h3 className="font-medium text-gray-900">
              {item.name} - {item.color} / {item.size}
            </h3>
            <p className="text-sm text-gray-500">24 PCS</p>
          </div>
        </div>
        {/* Quantity badge */}
        <QuantityBox item={item} onChange={onQuantityChange} />
      </div>
    </div>
  );
}
