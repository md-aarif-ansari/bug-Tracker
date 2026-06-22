import { useState } from "react";
import { useProject } from "../../context/ProjectContext";
import { FolderPlus, AlertCircle, X } from "lucide-react";

function CreateProjectModal() {
  const {
    isProjectCreateOpen,
    setIsProjectCreateOpen,
    addProject,
  } = useProject();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!isProjectCreateOpen) return null;

  async function handleCreate() {
    setError("");
    if (!name.trim()) return;
    setSubmitting(true);
    const err = await addProject({ name: name.trim(), description });
    setSubmitting(false);
    if (err) {
      setError(err);
      return;
    }
    setName("");
    setDescription("");
  }

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all">
      <div className="bg-white w-full max-w-[440px] rounded-2xl shadow-xl border border-slate-100 flex flex-col overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 select-none">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-50 text-indigo-600 p-1.5 rounded-lg">
              <FolderPlus className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-bold text-slate-800">Create Project</h2>
          </div>
          <button
            onClick={() => setIsProjectCreateOpen(false)}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-650 text-xs font-semibold p-3.5 rounded-xl flex items-center gap-2 border border-red-100">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Project Name
            </label>
            <input
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white bg-slate-50/50"
              placeholder="e.g. Mobile App Redesign"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Description
            </label>
            <textarea
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white bg-slate-50/50 min-h-[90px]"
              placeholder="Provide a brief summary of the goals..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2.5">
          <button
            className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-600 transition-colors"
            onClick={() => setIsProjectCreateOpen(false)}
          >
            Cancel
          </button>
          <button
            disabled={!name.trim() || submitting}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-indigo-600/30"
            onClick={handleCreate}
          >
            {submitting ? "Creating..." : "Create Project"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateProjectModal;
