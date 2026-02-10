export default function TextInput() {
  return (
    <textarea
      className="w-full mt-6 p-4 rounded-xl bg-slate-900 border border-slate-700 focus:outline-none focus:border-cyan-400"
      rows="8"
      placeholder="Paste book text here..."
    />
  );
}
