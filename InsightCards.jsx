import { motion } from "framer-motion";

const insights = [
  { title: "Core Idea", value: "Human ambition vs limitation" },
  { title: "Cognitive Load", value: "High" },
  { title: "Emotional Tone", value: "Intense" },
  { title: "Reading Fatigue", value: "25 mins" }
];

export default function InsightCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
      {insights.map((i, idx) => (
        <motion.div
          key={idx}
          whileHover={{ scale: 1.05 }}
          className="bg-slate-900 border border-slate-700 p-4 rounded-xl"
        >
          <p className="text-slate-400">{i.title}</p>
          <h3 className="text-xl font-semibold mt-1">{i.value}</h3>
        </motion.div>
      ))}
    </div>
  );
}
