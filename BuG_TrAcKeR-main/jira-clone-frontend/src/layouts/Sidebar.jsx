import ProjectList from "../components/project/ProjectList";
import { useProject } from "../context/ProjectContext";
import { FolderKanban, Plus, Users, Layout } from "lucide-react";

function Sidebar() {
  const { setIsProjectCreateOpen, setIsMemberModalOpen } = useProject();

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 text-slate-200 flex flex-col h-full select-none">
      {/* Brand Header */}
      <div className="h-14 flex items-center gap-2.5 px-6 border-b border-slate-800">
        <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
          <FolderKanban className="w-4 h-4" />
        </div>
        <span className="font-bold text-slate-100 tracking-wide text-sm">
          Bug Tracker
        </span>
      </div>

      {/* Main Nav Section */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between px-2 mb-1.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
              Current Projects
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsMemberModalOpen(true)}
                title="Manage Members"
                className="text-slate-400 hover:text-indigo-400 p-1 rounded hover:bg-slate-800 transition-colors"
              >
                <Users className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsProjectCreateOpen(true)}
                title="New Project"
                className="text-slate-400 hover:text-indigo-400 p-1 rounded hover:bg-slate-800 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <ProjectList />
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/45 text-center">
        <span className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase block">
          Bug Tracker Dashboard
        </span>
      </div>
    </aside>
  );
}

export default Sidebar;
