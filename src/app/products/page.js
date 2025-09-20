// products page - placeholder for now

export default function ProductsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Products</h1>
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
         <div className="text-4xl mb-4">
          <img
            src="/icons/Products Icon bold.png"
            alt="Products Icon"
            className="block mx-auto w-16 h-16"
          />
        </div>
        <h2 className="text-lg font-medium text-gray-900 mb-2">Products Management</h2>
        <p className="text-gray-600">
          This page would show your product catalog, where you can create and manage 
          products made from your materials.
        </p>
      </div>
    </div>
  );
}