
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';

const ProjectDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { getProjectById } = useData();
    const { t } = useLanguage();
    const project = id ? getProjectById(id) : undefined;

    if (!project) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl">Project not found</h2>
                <Link to="/" className="text-primary-600 dark:text-primary-400 hover:underline mt-4 inline-block">
                    {t('goBack')}
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden animate-slide-in-up">
            <img src={project.imageUrl} alt={project.title} className="w-full h-96 object-cover" />
            <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">{project.title}</h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">{new Date(project.date).toLocaleDateString()}</p>
                    </div>
                    {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700 transition-colors duration-300">
                            {t('visitWebsite')}
                        </a>
                    )}
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-semibold mb-3">{t('overview')}</h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{project.description}</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-semibold mb-3">{t('technologiesUsed')}</h2>
                    <div className="flex flex-wrap gap-3">
                        {project.tags.map(tag => (
                            <span key={tag} className="text-sm font-medium py-2 px-4 rounded-full text-primary-700 bg-primary-100 dark:bg-primary-900 dark:text-primary-300">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-12">
                    <Link to="/projects" className="text-primary-600 dark:text-primary-400 hover:underline font-semibold">
                        &larr; {t('goBack')}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetailPage;
   