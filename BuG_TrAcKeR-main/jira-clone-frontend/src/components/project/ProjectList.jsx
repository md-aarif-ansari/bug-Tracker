import { useEffect } from "react";
import { useProject } from "../../context/ProjectContext";
import { Briefcase } from "lucide-react";

function ProjectList() {
  const {
    currentProject,
    setCurrentProject,
    projects,
    loadProjects,
  } = useProject();

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  return (
    <div className="space-y-1">
      {projects.length === 0 && (
        <div className="text-[11px] text-slate-500 font-medium px-3 py-4 text-center bg-slate-800/40 rounded-xl border border-dashed border-slate-800">
          No projects available
        </div>
      )}

      {projects.map((project) => {
        const isActive = currentProject?.id === project.id;
        return (
          <div
            key={project.id}
            onClick={() => setCurrentProject(project)}
            className={`cursor-pointer flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all border ${
              isActive
                ? "bg-slate-800 border-slate-750 text-slate-100 shadow-sm"
                : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-850"
            }`}
          >
            <div className="flex items-center gap-2 truncate">
              <Briefcase className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? "text-indigo-400" : "text-slate-500"}`} />
              <span className="truncate">{project.name}</span>
            </div>
            <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
              isActive ? "bg-indigo-500/15 text-indigo-300" : "bg-slate-800 text-slate-500"
            }`}>
              {project.key}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default ProjectList;
