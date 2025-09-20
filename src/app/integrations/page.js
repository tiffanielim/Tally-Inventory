// integrations page - placeholder for now

export default function IntegrationsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Integrations</h1>
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
         <div className="text-4xl mb-4">
          <img
            src="/icons/Integrations Icon bold.png"
            alt="Integrations Icon"
            className="block mx-auto w-16 h-16"
          />
        </div>
        <h2 className="text-lg font-medium text-gray-900 mb-2">Third-Party Integrations</h2>
        <p className="text-gray-600">
          This page would handle integrations with other services like payment gateways, shipping providers, and marketing tools.
        </p>
      </div>
    </div>
  );
}