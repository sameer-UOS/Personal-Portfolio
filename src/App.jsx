import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import ProjectDetails from "./ProjectDetails";

import GitHubProjectDetail from "./GitHubProjectDetail";
import GitHubProjects from "./GitHubProjects";
import Contact from "./Contact";
import Footer from "./Footer";

import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";

const homeData = {
  name: "Sameer Khan",
  role: "Software Engineering Student Building Real-World Web Applications",
  description:
    "I'm a Software Engineering student at the University of Swat. I build practical web applications with React and modern JavaScript, and I learn by shipping real projects — from interactive interfaces to database-backed apps with authentication and admin panels.",
  buttons: [
    { text: "View Projects", link: "/projects" },
    { text: "Contact Me", link: "/contact" },
  ],
};

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdmin && <Navbar />}

      <Routes>
        <Route path="/" element={<Home homeData={homeData} />} />
        <Route path="/about" element={<About />} />
        {/* Education now lives on the About page; keep old links working */}
        <Route path="/education" element={<Navigate to="/about" replace />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/github-projects" element={<GitHubProjects />} />
        <Route path="/github-projects/:id" element={<GitHubProjectDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>

      {!isAdmin && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
