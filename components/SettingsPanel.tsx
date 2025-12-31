
import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { SunIcon, MoonIcon, XIcon } from './icons';

interface SettingsPanelProps {
    isOpen: boolean;
    onClose: () => void;
}
type AccentColor = 'indigo' | 'teal' | 'rose' | 'amber';

const accentColors: { name: AccentColor, faName: string, className: string }[] = [
    { name: 'indigo', faName: 'نیلی', className: 'bg-indigo-600' },
    { name: 'teal', faName: 'فیروزه‌ای', className: 'bg-teal-600' },
    { name: 'rose', faName: 'صورتی', className: 'bg-rose-600' },
    { name: 'amber', faName: 'کهربایی', className: 'bg-amber-600' },
]

const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose }) => {
    const { theme, setTheme, accentColor, setAccentColor } = useTheme();
    const { language, setLanguage, t } = useLanguage();

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            ></div>
            {/* Drawer */}
            <div
                className={`fixed top-0 end-0 h-full w-80 bg-white dark:bg-gray-800 shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'}`}
            >
                <div className="p-6">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-xl font-bold">{t('settings')}</h2>
                        <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                            <XIcon className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="space-y-6">
                        {/* Theme */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('theme')}</label>
                            <div className="flex justify-around bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                                <button onClick={() => setTheme('light')} className={`w-full flex justify-center items-center p-2 rounded-md ${theme === 'light' ? 'bg-white dark:bg-gray-600 shadow' : ''}`}>
                                    <SunIcon className="w-5 h-5 text-yellow-500 me-2" /> {t('light')}
                                </button>
                                <button onClick={() => setTheme('dark')} className={`w-full flex justify-center items-center p-2 rounded-md ${theme === 'dark' ? 'bg-white dark:bg-gray-900 shadow' : ''}`}>
                                    <MoonIcon className="w-5 h-5 text-primary-400 me-2" /> {t('dark')}
                                </button>
                            </div>
                        </div>

                        {/* Language */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('language')}</label>
                            <div className="flex justify-around bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                                <button onClick={() => setLanguage('en')} className={`w-full px-4 py-2 rounded-md text-sm ${language === 'en' ? 'bg-white dark:bg-gray-600 shadow' : ''}`}>English</button>
                                <button onClick={() => setLanguage('fa')} className={`w-full px-4 py-2 rounded-md text-sm ${language === 'fa' ? 'bg-white dark:bg-gray-600 shadow' : ''}`}>فارسی</button>
                            </div>
                        </div>

                        {/* Accent Color */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('accentColor')}</label>
                            <div className="grid grid-cols-2 gap-3">
                                {accentColors.map(color => (
                                    <button
                                        key={color.name}
                                        onClick={() => setAccentColor(color.name)}
                                        className={`flex items-center p-2 rounded-lg border-2 transition-colors ${accentColor === color.name ? 'border-primary-500' : 'border-transparent hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                                    >
                                        <span className={`w-5 h-5 rounded-full ${color.className} me-3`}></span>
                                        <span>{language === 'fa' ? color.faName : t(color.name)}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SettingsPanel;
   