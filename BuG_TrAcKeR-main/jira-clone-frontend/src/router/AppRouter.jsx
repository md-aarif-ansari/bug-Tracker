import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import IssueListPage from "../pages/IssueListPage";
import BoardPage from "../pages/BoardPage";
import ProjectPage from "../pages/ProjectPage";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/issues" element={<IssueListPage />} />
      <Route path="/board" element={<BoardPage />} />
      <Route path="/projects" element={<ProjectPage />} />
    </Routes>
  );
}

export default AppRouter;
