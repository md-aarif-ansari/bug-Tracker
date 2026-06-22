import { useEffect, useMemo, useState } from "react";
import { DndContext } from "@dnd-kit/core";
import { useProject } from "../context/ProjectContext";
import BoardColumn from "../components/board/BoardColumn";
import { Search, Filter, RefreshCw } from "lucide-react";

function BoardPage() {
  const { currentProject, issues, updateIssueById, loadIssues } = useProject();
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("ALL");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (currentProject) {
      loadIssues(currentProject.id);
    }
  }, [currentProject, loadIssues]);

  const handleRefresh = async () => {
    if (!currentProject) return;
    setRefreshing(true);
    await loadIssues(currentProject.id);
    setRefreshing(false);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return issues.filter((i) => {
      const matchesQuery =
        !q ||
        i.summary?.toLowerCase().includes(q) ||
        i.title?.toLowerCase().includes(q) ||
        i.key?.toLowerCase().includes(q) ||
        i.assignee?.toLowerCase().includes(q) ||
        i.reporter?.toLowerCase().includes(q);
      const matchesPriority = priority === "ALL" || i.priority === priority;
      return matchesQuery && matchesPriority;
    });
  }, [issues, query, priority]);

  if (!currentProject) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center p-6">
        <h3 className="text-slate-700 font-bold mb-1">No Active Project Selected</h3>
        <p className="text-xs text-slate-500 max-w-sm mb-4">
          Select or create a project from the sidebar to view its Kanban board.
        </p>
      </div>
    );
  }

  const columns = {
    TODO: filtered.filter((i) => i.status === "TODO"),
    IN_PROGRESS: filtered.filter((i) => i.status === "IN_PROGRESS"),
    DONE: filtered.filter((i) => i.status === "DONE"),
  };

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;

    const issueId = active.id;
    const newStatus = over.id;

    const issue = issues.find((i) => i.id === issueId);
    if (!issue || issue.status === newStatus) return;

    updateIssueById({ ...issue, status: newStatus });
  }

  return (
    <div className="space-y-6">
      {/* Board Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-widest">
            <span>Projects</span>
            <span>/</span>
            <span>{currentProject.name}</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-800 mt-1">
            Kanban Board
          </h2>
        </div>
        <button
          onClick={handleRefresh}
          className="flex items-center gap-2 border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
          Refresh Board
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 border border-slate-100 rounded-2xl shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white bg-slate-50/50"
            placeholder="Search by key, title, assignee..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            className="bg-slate-50/50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="ALL">All Priorities</option>
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
            <option value="CRITICAL">CRITICAL</option>
          </select>
        </div>
      </div>

      {/* Dnd Board Grid */}
      <DndContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <BoardColumn id="TODO" title="To Do" count={columns.TODO.length} issues={columns.TODO} />
          <BoardColumn id="IN_PROGRESS" title="In Progress" count={columns.IN_PROGRESS.length} issues={columns.IN_PROGRESS} />
          <BoardColumn id="DONE" title="Done" count={columns.DONE.length} issues={columns.DONE} />
        </div>
      </DndContext>
    </div>
  );
}

export default BoardPage;
