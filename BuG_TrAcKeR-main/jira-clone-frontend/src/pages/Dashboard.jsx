import { useEffect, useMemo } from "react";
import { useProject } from "../context/ProjectContext";
import { getToken, getTokenPayload } from "../utils/token";
import { Link } from "react-router-dom";
import {
  Folder,
  Layers,
  CheckCircle,
  PlusCircle,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  User,
  Users,
  Briefcase,
  Play
} from "lucide-react";

function Dashboard() {
  const {
    projects,
    loadProjects,
    issues,
    loadIssues,
    currentProject,
    setCurrentProject,
    setIsCreateOpen,
    setIsProjectCreateOpen,
    setSelectedIssue,
  } = useProject();

  const token = getToken();
  const currentUserEmail = useMemo(() => {
    if (!token) return "";
    return getTokenPayload(token)?.sub || "";
  }, [token]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  useEffect(() => {
    if (currentProject) {
      loadIssues(currentProject.id);
    }
  }, [currentProject, loadIssues]);

  // Statistics
  const stats = useMemo(() => {
    const totalProjects = projects.length;
    const totalIssues = issues.length;
    const myIssues = issues.filter((i) => i.assignee === currentUserEmail).length;
    const completedIssues = issues.filter((i) => i.status === "DONE").length;
    const openIssues = totalIssues - completedIssues;

    const critical = issues.filter((i) => i.priority === "CRITICAL").length;
    const high = issues.filter((i) => i.priority === "HIGH").length;
    const medium = issues.filter((i) => i.priority === "MEDIUM").length;
    const low = issues.filter((i) => i.priority === "LOW").length;

    return {
      totalProjects,
      totalIssues,
      myIssues,
      completedIssues,
      openIssues,
      priority: { critical, high, medium, low },
    };
  }, [issues, projects, currentUserEmail]);

  const recentIssuesForMe = useMemo(() => {
    return issues
      .filter((i) => i.assignee === currentUserEmail && i.status !== "DONE")
      .slice(0, 5);
  }, [issues, currentUserEmail]);

  return (
    <div className="space-y-8 pb-10">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-6 rounded-2xl text-white shadow-lg shadow-indigo-950/20">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Welcome back, {currentUserEmail.split("@")[0]}!
          </h1>
          <p className="text-slate-300 text-sm mt-1">
            Here is the status of your software projects and pending sprints.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setIsProjectCreateOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-md shadow-indigo-600/35 hover:scale-[1.02]"
          >
            <PlusCircle className="w-4 h-4" />
            New Project
          </button>
          {currentProject && (
            <button
              onClick={() => setIsCreateOpen(true)}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-md shadow-emerald-600/35 hover:scale-[1.02]"
            >
              <PlusCircle className="w-4 h-4" />
              Create Issue
            </button>
          )}
        </div>
      </div>

      {/* Main Grid Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Project Card */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between group">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Projects
            </p>
            <h3 className="text-3xl font-bold text-slate-800">
              {stats.totalProjects}
            </h3>
            <Link
              to="/projects"
              className="text-xs text-indigo-600 font-medium inline-flex items-center gap-1 hover:underline mt-2"
            >
              View list <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="bg-indigo-50 text-indigo-600 p-3 rounded-xl">
            <Briefcase className="w-6 h-6" />
          </div>
        </div>

        {/* Total Issues Card */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between group">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Project Issues
            </p>
            <h3 className="text-3xl font-bold text-slate-800">
              {stats.totalIssues}
            </h3>
            {currentProject ? (
              <span className="text-xs text-slate-400 block truncate max-w-[150px]">
                In: {currentProject.name}
              </span>
            ) : (
              <span className="text-xs text-slate-400 block">Select a project</span>
            )}
          </div>
          <div className="bg-slate-100 text-slate-600 p-3 rounded-xl">
            <Layers className="w-6 h-6" />
          </div>
        </div>

        {/* Assigned Issues Card */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between group">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              My Pending Tasks
            </p>
            <h3 className="text-3xl font-bold text-slate-800">
              {stats.myIssues}
            </h3>
            <Link
              to="/board"
              className="text-xs text-emerald-600 font-medium inline-flex items-center gap-1 hover:underline mt-2"
            >
              Open Board <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl">
            <User className="w-6 h-6" />
          </div>
        </div>

        {/* Completed Issues Card */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between group">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Completed Tasks
            </p>
            <h3 className="text-3xl font-bold text-slate-800">
              {stats.completedIssues}
            </h3>
            <span className="text-xs text-slate-400 block">
              {stats.totalIssues > 0
                ? `${Math.round((stats.completedIssues / stats.totalIssues) * 100)}% completion rate`
                : "No issues created yet"}
            </span>
          </div>
          <div className="bg-teal-50 text-teal-600 p-3 rounded-xl">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Project selector dropdown (Secondary dashboard filter) */}
      <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-sm">
        <div className="flex items-center gap-2">
          <Folder className="w-5 h-5 text-slate-400" />
          <span className="text-sm font-semibold text-slate-700">Currently Analyzing Project:</span>
        </div>
        <select
          value={currentProject?.id || ""}
          onChange={(e) => {
            const found = projects.find((p) => String(p.id) === String(e.target.value));
            if (found) setCurrentProject(found);
          }}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
        >
          {projects.length === 0 && <option value="">No Projects Found</option>}
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {/* Bottom Layout split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Recent Assigned Tasks */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-50">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-500" />
              My Active Sprint Items ({stats.myIssues})
            </h3>
            <Link to="/board" className="text-xs text-indigo-600 font-semibold hover:underline">
              View Sprint Board
            </Link>
          </div>

          {recentIssuesForMe.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-50 text-slate-400">
                <CheckCircle className="w-6 h-6 text-emerald-500" />
              </div>
              <p className="text-slate-500 text-sm font-medium">
                Awesome! You have no pending issues in this project.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentIssuesForMe.map((issue) => (
                <div
                  key={issue.id}
                  onClick={() => setSelectedIssue(issue)}
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 cursor-pointer transition-all"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                        {issue.key}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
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
                    <p className="text-sm font-semibold text-slate-800">
                      {issue.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-medium">
                      {issue.status}
                    </span>
                    <Play className="w-4 h-4 text-slate-300 hover:text-indigo-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Project Members & Priority Chart */}
        <div className="space-y-6">
          {/* Priority Distribution Chart Mock */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Priority Distribution
            </h3>
            {stats.totalIssues === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">No issues in project</p>
            ) : (
              <div className="space-y-3">
                {/* Critical */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>Critical Priority</span>
                    <span>{stats.priority.critical}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-red-500 transition-all duration-500"
                      style={{ width: `${(stats.priority.critical / stats.totalIssues) * 100}%` }}
                    />
                  </div>
                </div>
                {/* High */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>High Priority</span>
                    <span>{stats.priority.high}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-orange-500 transition-all duration-500"
                      style={{ width: `${(stats.priority.high / stats.totalIssues) * 100}%` }}
                    />
                  </div>
                </div>
                {/* Medium */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>Medium Priority</span>
                    <span>{stats.priority.medium}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 transition-all duration-500"
                      style={{ width: `${(stats.priority.medium / stats.totalIssues) * 100}%` }}
                    />
                  </div>
                </div>
                {/* Low */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>Low Priority</span>
                    <span>{stats.priority.low}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-400 transition-all duration-500"
                      style={{ width: `${(stats.priority.low / stats.totalIssues) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Project Members List */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-500" />
              Project Members ({currentProject?.members?.length || 0})
            </h3>
            {!currentProject ? (
              <p className="text-xs text-slate-400 py-6 text-center">No project selected</p>
            ) : (
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {currentProject.members?.map((email, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-700 capitalize">
                      {email.charAt(0)}
                    </div>
                    <div className="truncate flex-1">
                      <p className="text-xs font-semibold text-slate-800 truncate">
                        {email.split("@")[0]}
                      </p>
                      <p className="text-[10px] text-slate-500 truncate">
                        {email}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;