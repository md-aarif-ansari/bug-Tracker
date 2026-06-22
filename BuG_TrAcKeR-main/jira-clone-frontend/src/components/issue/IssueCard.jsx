import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { useProject } from "../../context/ProjectContext";
import { AlertCircle, ArrowUpCircle, Play } from "lucide-react";

function IssueCard({ issue }) {
  const { setSelectedIssue } = useProject();

  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: issue.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 50 : "auto",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onClick={() => setSelectedIssue(issue)}
      className="bg-white p-4 rounded-xl border border-slate-150 hover:border-slate-250 hover:shadow-md cursor-pointer transition-all active:scale-[0.98] group relative flex flex-col gap-2"
    >
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
          {issue.key}
        </span>
        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
          issue.priority === "CRITICAL"
            ? "bg-red-50 text-red-600"
            : issue.priority === "HIGH"
            ? "bg-orange-50 text-orange-600"
            : issue.priority === "MEDIUM"
            ? "bg-blue-50 text-blue-600"
            : "bg-slate-50 text-slate-600"
        }`}>
          {issue.priority}
        </span>
      </div>

      {/* Summary / Title */}
      <div className="font-bold text-slate-800 text-xs tracking-wide leading-relaxed truncate group-hover:text-indigo-600 transition-colors">
        {issue.summary || issue.title}
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between border-t border-slate-50 pt-2 mt-1">
        <div className="flex items-center gap-1.5 select-none">
          <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-600 uppercase border border-slate-200">
            {issue.assignee ? issue.assignee.charAt(0) : "?"}
          </div>
          <span className="text-[10px] font-medium text-slate-500 truncate max-w-[100px]">
            {issue.assignee ? issue.assignee.split("@")[0] : "Unassigned"}
          </span>
        </div>
        <Play className="w-3 h-3 text-slate-300 group-hover:text-indigo-500 transition-colors" />
      </div>
    </div>
  );
}

export default IssueCard;