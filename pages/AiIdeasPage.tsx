
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import AiIdeaGenerator from '../components/AiIdeaGenerator';

const AiIdeasPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold">{t('aiIdeasTitle')}</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">{t('aiIdeasSubtitle')}</p>
      </div>
      <AiIdeaGenerator />
    </div>
  );
};

export default AiIdeasPage;
   