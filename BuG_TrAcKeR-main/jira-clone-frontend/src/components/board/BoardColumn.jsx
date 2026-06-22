import { useDroppable } from "@dnd-kit/core";
import IssueCard from "../issue/IssueCard";

function BoardColumn({ id, title, count = 0, issues }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`rounded-2xl p-4 min-h-[480px] transition-all flex flex-col border ${
        isOver
          ? "bg-slate-100/80 border-indigo-250 ring-2 ring-indigo-500/15"
          : "bg-slate-50/70 border-slate-100"
      }`}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 select-none">
        <h3 className="font-bold text-slate-800 text-sm">{title}</h3>
        <span className="text-xs font-bold font-mono bg-slate-200/60 text-slate-600 px-2 py-0.5 rounded-full">
          {count}
        </span>
      </div>

      {/* Issues Stack */}
      <div className="space-y-3 flex-1 overflow-y-auto max-h-[600px] pr-1">
        {issues.map((issue) => (
          <IssueCard key={issue.id} issue={issue} />
        ))}
        {issues.length === 0 && (
          <div className="py-12 text-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-xl bg-white/50">
            No issues
          </div>
        )}
      </div>
    </div>
  );
}

export default BoardColumn;