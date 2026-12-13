import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./site/HomePage";
import AboutPage from "./site/AboutPage";
import WorkWithMePage from "./site/WorkWithMePage";
import ProjectsPage from "./site/ProjectsPage";
import WritingPage from "./site/WritingPage";
import ContactPage from "./site/ContactPage";
import BlogPostPage from "./pages/BlogPostPage";
import GluteLandingPage from "./pages/GluteLandingPage";
import GluteProgramPage from "./pages/GluteProgramPage";
import GluteAppLogin from "./pages/GluteAppLogin";
import GluteAppHome from "./pages/GluteAppHome";
import GluteTrainerClients from "./pages/GluteTrainerClients";
import GluteClientProgram from "./pages/GluteClientProgram";
import GluteClientProgress from "./pages/GluteClientProgress";
import { AuthProvider } from "./auth/AuthProvider";
import { RequireAuth } from "./auth/RequireAuth";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/work-with-me" element={<WorkWithMePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/writing" element={<WritingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<Navigate to="/writing" replace />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/glute" element={<GluteLandingPage />} />
        <Route path="/glute/program" element={<GluteProgramPage />} />
        <Route path="/glute/app/login" element={<GluteAppLogin />} />
        <Route path="/glute/app" element={<RequireAuth><GluteAppHome /></RequireAuth>} />
        <Route path="/glute/app/program" element={<RequireAuth><GluteClientProgram /></RequireAuth>} />
        <Route path="/glute/app/clients" element={<RequireAuth role="trainer"><GluteTrainerClients /></RequireAuth>} />
        <Route path="/glute/app/clients/:clientId" element={<RequireAuth role="trainer"><GluteClientProgress /></RequireAuth>} />
        {/* Old IMG and funnel pages now land on the home page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
