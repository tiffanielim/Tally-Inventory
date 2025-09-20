'use client';

export default function HeaderBar() {
  return (
    <div className="bg-white border-b border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
          <span>Materials</span>
          <span className="font-normal">/ Blanks</span>
        </h1>
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button className="px-4 py-2 bg-white rounded-md shadow-sm text-sm font-medium text-gray-900">
            Inventory
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900">
            Order Queue
          </button>
        </div>
      </div>
    </div>
  );
}
