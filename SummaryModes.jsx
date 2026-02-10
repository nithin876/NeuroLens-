export default function SummaryModes() {
  return (
    <div className="mt-8">
      <h3 className="text-lg mb-2">Adaptive Summary</h3>
      <div className="flex gap-3">
        {["Logical", "Creative", "Fast", "Academic"].map(mode => (
          <button
            key={mode}
            className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-900 font-semibold hover:bg-cyan-400"
          >
            {mode}
          </button>
        ))}
      </div>
    </div>
  );
}
