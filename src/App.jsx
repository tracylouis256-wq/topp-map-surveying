import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectMapPage from './pages/ProjectMapPage';
import ServicesPage from './pages/ServicesPage';
import SurveyRequestPage from './pages/SurveyRequestPage';
import NotFoundPage from './pages/NotFoundPage';
import WhatsAppButton from './components/common/WhatsAppButton';

/* Content is managed with Decap CMS at /admin/ (public/admin/index.html).
   The old React admin (login + requests dashboard) depended on a backend
   API that does not exist, so it has been removed from the app. */
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="project-map" element={<ProjectMapPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="request-survey" element={<SurveyRequestPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <WhatsAppButton />
    </Router>
  );
}

export default App;
