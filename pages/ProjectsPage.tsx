
import React, { useState, useMemo } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useData } from '../contexts/DataContext';
import ProjectList from '../components/ProjectList';
import { SearchIcon } from '../components/icons';

const ProjectsPage: React.FC = () => {
  const { t } = useLanguage();
  const { projects } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    projects.forEach(p => p.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects
      .filter(p => {
        if (!activeTag) return true;
        return p.tags.includes(activeTag);
      })
      .filter(p => {
        if (!searchTerm) return true;
        const lowerCaseSearch = searchTerm.toLowerCase();
        return (
          p.title.toLowerCase().includes(lowerCaseSearch) ||
          p.description.toLowerCase().includes(lowerCaseSearch)
        );
      });
  }, [projects, searchTerm, activeTag]);

  return (
    <div className="animate-fade-in space-y-12">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold">{t('projectsTitle')}</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">{t('projectsSubtitle')}</p>
      </div>

      {/* Filter and Search Controls */}
      <div className="space-y-6">
        {/* Tag Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setActiveTag(null)}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 ${!activeTag ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
          >
            {t('allProjects')}
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 ${activeTag === tag ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
            >
              {tag}
            </button>
          ))}
        </div>
        {/* Search Bar */}
        <div className="relative max-w-lg mx-auto">
          <input
            type="text"
            placeholder={t('searchProjects')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 ps-10 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <SearchIcon className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      <ProjectList projects={filteredProjects} />
    </div>
  );
};

export default ProjectsPage;
   