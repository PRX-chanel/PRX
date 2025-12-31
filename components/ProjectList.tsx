
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import ProjectCard from './ProjectCard';
import type { Project } from '../types';

interface ProjectListProps {
    projects: Project[];
}

const ProjectList: React.FC<ProjectListProps> = ({ projects }) => {
    const { t } = useLanguage();

    if (projects.length === 0) {
        return (
            <div className="text-center py-16">
                <h3 className="text-2xl text-gray-500 dark:text-gray-400">{t('noProjects')}</h3>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(project => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </div>
    );
};

export default ProjectList;
   