import TextInput from "../components/TextInput";
import InsightCards from "../components/InsightCards";
import FocusChart from "../components/FocusChart";
import SummaryModes from "../components/SummaryModes";

export default function Dashboard() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-cyan-400">
        NeuroLens
      </h1>
      <p className="text-slate-400 mt-2">
        AI that understands how humans read
      </p>

      <TextInput />
      <InsightCards />
      <FocusChart />
      <SummaryModes />
    </div>
  );
}
