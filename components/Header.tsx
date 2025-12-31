
import React, { useState, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import SettingsPanel from './SettingsPanel';
import AdminLogin from './AdminLogin';
import { MenuIcon, XIcon } from './icons';
import { Cog8ToothIcon } from './icons'; // Using a new icon for settings

const Header: React.FC = () => {
    const { t } = useLanguage();
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const clickCount = useRef(0);
    const clickTimer = useRef<number | null>(null);

    const handleLogoClick = () => {
        clickCount.current += 1;
        if (clickTimer.current) clearTimeout(clickTimer.current);
        clickTimer.current = window.setTimeout(() => { clickCount.current = 0; }, 2000);
        if (clickCount.current >= 7) {
            setIsLoginOpen(true);
            clickCount.current = 0;
            if (clickTimer.current) clearTimeout(clickTimer.current);
        }
    };

    const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `transition-colors duration-300 ${isActive ? 'text-primary-600 dark:text-primary-400 font-semibold' : 'text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400'}`;
    
    const mobileNavLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `block py-2 px-4 text-lg rounded-md ${isActive ? 'bg-primary-100 dark:bg-gray-700 text-primary-700 dark:text-primary-300 font-semibold' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`;

    return (
        <>
            <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-0 z-50 shadow-md">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <Link to="/" className="text-3xl font-bold text-primary-600 dark:text-primary-400" onClick={handleLogoClick} title="PRX">
                            PRX
                        </Link>
                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
                            <NavLink to="/" className={navLinkClasses} end>{t('navHome')}</NavLink>
                            <NavLink to="/projects" className={navLinkClasses}>{t('navProjects')}</NavLink>
                            <NavLink to="/collaborate" className={navLinkClasses}>{t('navCollaborate')}</NavLink>
                            <NavLink to="/ai-ideas" className={navLinkClasses}>{t('navAiIdeas')}</NavLink>
                        </nav>
                        <div className="flex items-center">
                            <button onClick={() => setIsSettingsOpen(true)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                                <Cog8ToothIcon className="h-6 w-6 text-gray-600 dark:text-gray-300" />
                            </button>
                            {/* Mobile Nav Toggle */}
                            <div className="md:hidden ms-2">
                                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700">
                                    {isMobileMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-white dark:bg-gray-800 border-t dark:border-gray-700 animate-fade-in">
                        <nav className="container mx-auto px-4 py-4 space-y-2">
                            <NavLink to="/" className={mobileNavLinkClasses} end onClick={() => setIsMobileMenuOpen(false)}>{t('navHome')}</NavLink>
                            <NavLink to="/projects" className={mobileNavLinkClasses} onClick={() => setIsMobileMenuOpen(false)}>{t('navProjects')}</NavLink>
                            <NavLink to="/collaborate" className={mobileNavLinkClasses} onClick={() => setIsMobileMenuOpen(false)}>{t('navCollaborate')}</NavLink>
                            <NavLink to="/ai-ideas" className={mobileNavLinkClasses} onClick={() => setIsMobileMenuOpen(false)}>{t('navAiIdeas')}</NavLink>
                        </nav>
                    </div>
                )}
            </header>
            <AdminLogin isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
            <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        </>
    );
};
export default Header;
   