const items = ["Dashboard", "100K Progress", "Brein Tracker", "10 Fases", "Actiebord", "KPI's", "Weekly Review", "Instellingen"];

export function Sidebar() {
  return (
    <aside className="w-64 rounded-2xl bg-slate-900 p-6 text-slate-100">
      <h2 className="mb-8 text-lg font-semibold">10K → 100K Brein</h2>
      <nav className="space-y-2">
        {items.map((item, i) => (
          <button key={item} className={`w-full rounded-lg px-3 py-2 text-left text-sm ${i === 0 ? "bg-slate-700" : "hover:bg-slate-800"}`}>
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}
