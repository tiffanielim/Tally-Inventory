// fulfillment page - placeholder for now

export default function FulfillmentPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Fulfillment</h1>
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
        <div className="text-4xl mb-4">
          <img
            src="/icons/Fulfillment Icon bold.png"
            alt="Fulfillment Icon"
            className="block mx-auto w-16 h-16"
          />
        </div>
        <h2 className="text-lg font-medium text-gray-900 mb-2">Order Fulfillment</h2>
        <p className="text-gray-600">
          This page would handle order processing, shipping, and tracking. 
          You could see pending orders, print shipping labels, and update order status.
        </p>
      </div>
    </div>
  );
}