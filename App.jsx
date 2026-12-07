import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import SkillsPage from "./pages/SkillsPage.jsx";
import ExperiencePage from "./pages/ExperiencePage.jsx";
import CertificationsPage from "./pages/CertificationsPage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import NowPage from "./pages/NowPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

// Match Vite `base` (e.g. "/" on Vercel, "/Portfolio/" on GitHub Pages)
const basename = (import.meta.env.BASE_URL || "/").replace(/\/$/, "") || undefined;

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <HomePage /> },
        { path: "skills", element: <SkillsPage /> },
        { path: "experience", element: <ExperiencePage /> },
        { path: "certifications", element: <CertificationsPage /> },
        { path: "projects", element: <ProjectsPage /> },
        { path: "websites", element: <Navigate to="/projects" replace /> },
        { path: "games", element: <Navigate to="/projects" replace /> },
        { path: "now", element: <NowPage /> },
        { path: "contact", element: <ContactPage /> },
        { path: "*", element: <Navigate to="/" replace /> },
      ],
    },
  ],
  basename ? { basename } : undefined
);

export default function App() {
  return <RouterProvider router={router} />;
}
