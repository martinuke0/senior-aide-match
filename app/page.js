export default function Home() {
  return (
    <main className="min-h-screen bg-emerald-50 p-8">
      <h1 className="text-4xl font-bold text-emerald-900">SeniorAide Match</h1>
      <p className="mt-4 text-lg">Reliable home care matching where aides are scarce.</p>
      <div className="mt-8 grid md:grid-cols-2 gap-8 max-w-4xl">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-semibold">For Families</h2>
          <p className="mt-2">Tell us what you need. We match you with available aides in your area.</p>
          <button className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded">Request Care</button>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-semibold">For Aides</h2>
          <p className="mt-2">Flexible hours. Steady clients. Join the network.</p>
          <button className="mt-4 bg-slate-700 text-white px-4 py-2 rounded">Join as Aide</button>
        </div>
      </div>
    </main>
  );
}