'use client';

export default function SearchBar({
  searchTerm,
  onSearchChange,
}) {
  return (
    <div className="bg-white p-4 border-b border-gray-200">
      <div className="flex items-center justify-between">
        {/* Left side - Search input */}
        <div className="flex items-center space-x-4 flex-1">
          {/* Search input with icon */}
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <img
                src="/icons/Search Icon.png"
                alt="Search icon"
                className="w-5 h-5 object-contain"
              />
            </div>
            <input
              type="text"
              placeholder="Search Materials"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="
                w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                text-sm placeholder-gray-500
              "
            />
          </div>

          {/* Filter button */}
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <img
              src="/icons/Filter Icon.png"
              alt="Filter button"
              className="w-7 h-7 object-contain"
            />
          </button>

          {/* Sort button */}
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <img
              src="/icons/Sort Icon.png"
              alt="Sort button"
              className="w-7 h-7 object-contain"
            />
          </button>
        </div>
      </div>
    </div>
  );
}