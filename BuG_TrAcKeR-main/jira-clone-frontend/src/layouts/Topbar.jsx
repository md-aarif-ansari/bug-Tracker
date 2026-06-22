import { NavLink } from "react-router-dom";
import { useProject } from "../context/ProjectContext";
import { clearToken } from "../utils/token";
import { PlayCircle, Plus, LogOut, LayoutGrid, CheckSquare, Kanban, FolderGit2 } from "lucide-react";

function Topbar() {
  const { setIsCreateOpen, addRandomIssues, currentProject } = useProject();

  async function handleGenerate() {
    if (!currentProject) {
      alert("Select a project first.");
      return;
    }
    const raw = window.prompt("How many issues to generate?", "5");
    if (!raw) return;
    const count = Number(raw);
    if (!Number.isFinite(count) || count <= 0) return;
    const err = await addRandomIssues(Math.min(count, 50));
    if (err) alert(err);
  }

  return (
    <div className="flex items-center justify-between px-6 h-14 border-b border-slate-150 bg-white select-none">
      <div className="flex items-center gap-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-1.5 text-sm font-semibold transition-colors py-1 ${
              isActive
                ? "text-indigo-600 border-b-2 border-indigo-600"
                : "text-slate-500 hover:text-slate-800"
            }`
          }
        >
          <LayoutGrid className="w-4 h-4" />
          Dashboard
        </NavLink>

        <NavLink
          to="/issues"
          className={({ isActive }) =>
            `flex items-center gap-1.5 text-sm font-semibold transition-colors py-1 ${
              isActive
                ? "text-indigo-600 border-b-2 border-indigo-600"
                : "text-slate-500 hover:text-slate-800"
            }`
          }
        >
          <CheckSquare className="w-4 h-4" />
          Issues List
        </NavLink>

        <NavLink
          to="/board"
          className={({ isActive }) =>
            `flex items-center gap-1.5 text-sm font-semibold transition-colors py-1 ${
              isActive
                ? "text-indigo-600 border-b-2 border-indigo-600"
                : "text-slate-500 hover:text-slate-800"
            }`
          }
        >
          <Kanban className="w-4 h-4" />
          Kanban Board
        </NavLink>

        <NavLink
          to="/projects"
          className={({ isActive }) =>
            `flex items-center gap-1.5 text-sm font-semibold transition-colors py-1 ${
              isActive
                ? "text-indigo-600 border-b-2 border-indigo-600"
                : "text-slate-500 hover:text-slate-800"
            }`
          }
        >
          <FolderGit2 className="w-4 h-4" />
          Projects
        </NavLink>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleGenerate}
          className="flex items-center gap-1.5 border border-slate-200 text-slate-600 hover:bg-slate-50 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all"
        >
          <PlayCircle className="w-3.5 h-3.5" />
          Generate Dev Data
        </button>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm shadow-emerald-600/30"
        >
          <Plus className="w-3.5 h-3.5" />
          Create Issue
        </button>

        <div className="h-6 w-px bg-slate-200 mx-1"></div>

        <button
          onClick={() => {
            clearToken();
            window.dispatchEvent(new Event("auth:logout"));
          }}
          className="flex items-center gap-1.5 text-slate-500 hover:text-red-600 px-2 py-1 rounded-lg text-xs font-semibold transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Topbar;
