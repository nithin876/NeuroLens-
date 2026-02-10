import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { point: 1, focus: 90 },
  { point: 2, focus: 82 },
  { point: 3, focus: 65 },
  { point: 4, focus: 40 }
];

export default function FocusChart() {
  return (
    <div className="mt-8 bg-slate-900 p-4 rounded-xl border border-slate-700">
      <h3 className="mb-2 text-lg">Reader Focus Curve</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <XAxis dataKey="point" />
          <Tooltip />
          <Line type="monotone" dataKey="focus" stroke="#22d3ee" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
