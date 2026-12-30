import {
  BookOpen,
  BookMarked,
  CheckCircle2,
  Star,
} from "lucide-react";

const icons = {
  "Total Books": BookOpen,
  Reading: BookMarked,
  Completed: CheckCircle2,
  "Want to Read": Star,
};

export default function StatsCard({ title, count, color }) {
  const Icon = icons[title] || BookOpen;

  return (
    <div className="card flex items-center justify-between">

      <div>
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <h3 className="mt-2 text-3xl font-bold">
          {count}
        </h3>
      </div>

      <div className={`rounded-xl p-4 text-white ${color}`}>
        <Icon size={25} />
      </div>

    </div>
  );
}