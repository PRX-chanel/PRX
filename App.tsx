
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { DataProvider } from './contexts/DataContext';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import CollaboratePage from './pages/CollaboratePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import AdminPage from './pages/AdminPage';
import AiIdeasPage from './pages/AiIdeasPage';
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTopButton from './components/BackToTopButton';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <DataProvider>
          <HashRouter>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/collaborate" element={<CollaboratePage />} />
                  <Route path="/ai-ideas" element={<AiIdeasPage />} />
                  <Route path="/project/:id" element={<ProjectDetailPage />} />
                  <Route path="/admin" element={<AdminPage />} />
                </Routes>
              </main>
              <Footer />
              <BackToTopButton />
            </div>
          </HashRouter>
        </DataProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
   