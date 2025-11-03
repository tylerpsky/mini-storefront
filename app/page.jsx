import Catalog from "./components/Catalog";

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">🛍 Mini Storefront</h1>
      <Catalog />
    </main>
  );
}