
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import CollaborateForm from '../components/CollaborateForm';

const CollaboratePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="animate-fade-in space-y-20">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold">{t('collaborateTitle')}</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">{t('collaborateSubtitle')}</p>
      </div>
      
      <CollaborateForm />

      <section className="text-center">
          <h2 className="text-3xl font-bold mb-8">{t('howItWorks')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Step 1 */}
              <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-300 rounded-full text-2xl font-bold mb-4">1</div>
                  <h3 className="text-xl font-semibold mb-2">{t('step1Title')}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{t('step1Desc')}</p>
              </div>
              {/* Step 2 */}
              <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-300 rounded-full text-2xl font-bold mb-4">2</div>
                  <h3 className="text-xl font-semibold mb-2">{t('step2Title')}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{t('step2Desc')}</p>
              </div>
              {/* Step 3 */}
              <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-300 rounded-full text-2xl font-bold mb-4">3</div>
                  <h3 className="text-xl font-semibold mb-2">{t('step3Title')}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{t('step3Desc')}</p>
              </div>
          </div>
      </section>

    </div>
  );
};

export default CollaboratePage;
   