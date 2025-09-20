'use client';

export default function QuantityBox({ item, onChange }) {

  const isLowStock =
    item.isBelowRequirement ??
    (item.quantity < (item.requiredPieces ?? item.packSize ?? item.pack_size));

  return (
    <div className="inline-flex items-stretch rounded-lg border border-gray-300 overflow-hidden">
      {/* minus area */}
      <button
        onClick={() => item.quantity > 0 && onChange(item.id, item.quantity - 1)}
        disabled={item.quantity === 0}
        className="w-12 h-12 flex items-center justify-center text-2xl text-gray-500 hover:bg-gray-50
                   disabled:opacity-40 disabled:cursor-not-allowed"
        aria-label="Decrease quantity"
      >
        −
      </button>

      <div className="flex flex-col items-stretch">
        {/* quantity cell */}
        <div
          className={[
            "h-10 min-w-[80px] flex items-center justify-center text-xl font-semibold border-x",
            isLowStock ? "" : "border-gray-200"
          ].join(" ")}
          style={
            isLowStock
              ? { backgroundColor: "#FAF2E3", borderLeftColor: "#C19A4D", borderRightColor: "#C19A4D" }
              : {}
          }
        >
          {item.quantity}
        </div>

        <div
          className="h-6 text-center text-xs tracking-wide uppercase flex items-center justify-center"
          style={
            isLowStock
              ? { backgroundColor: "#C19A4D", color: "#FFFFFF" }
              : { backgroundColor: "#F3F4F6", color: "#6B7280" }
          }
        >
          {item.packSize} PCS
        </div>
      </div>

      {/* plus area */}
      <button
        onClick={() => onChange(item.id, item.quantity + 1)}
        className="w-12 h-12 flex items-center justify-center text-2xl text-gray-500 hover:bg-gray-50"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
