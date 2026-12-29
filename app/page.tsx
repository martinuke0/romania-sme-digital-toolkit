export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">Romania SME Digital Toolkit</h1>
      <p className="text-lg mb-6">Simple tools for invoicing, inventory, and clients. Built for Romanian businesses that need practical solutions, not complexity.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border p-4 rounded">
          <h2 className="text-xl font-semibold">Facturi</h2>
          <p>Generate invoices fast, in Romanian.</p>
        </div>
        <div className="border p-4 rounded">
          <h2 className="text-xl font-semibold">Stoc</h2>
          <p>Track inventory without Excel hell.</p>
        </div>
        <div className="border p-4 rounded">
          <h2 className="text-xl font-semibold">Clienti</h2>
          <p>Manage customers simply.</p>
        </div>
      </div>
      <p className="mt-8 text-sm text-gray-600">MVP starter — extend as needed. Demand > supply for this kind of practical tool.</p>
    </main>
  );
}
