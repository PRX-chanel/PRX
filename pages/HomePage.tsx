
import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useData } from '../contexts/DataContext';
import ProjectList from '../components/ProjectList';

const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const { projects } = useData();
  const recentProjects = projects.slice(0, 3);

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="text-center py-20 animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-4">
          {t('heroTitle')}
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8">
          {t('heroSubtitle')}
        </p>
        <Link to="/projects" className="inline-block bg-primary-600 text-white font-bold py-3 px-8 rounded-full hover:bg-primary-700 transition-transform transform hover:scale-105 duration-300">
          {t('heroButton')}
        </Link>
      </section>

      {/* Recent Projects Section */}
      <section id="projects">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">{t('projectsTitle')}</h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">{t('projectsSubtitle')}</p>
        </div>
        <ProjectList projects={recentProjects} />
      </section>
    </div>
  );
};

export default HomePage;
   