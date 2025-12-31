
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import type { Project, CollaborationRequest } from '../types';
import { RequestStatus } from '../types';
import { PencilIcon } from '../components/icons';
import ConfirmationModal from '../components/ConfirmationModal';

const AdminPage: React.FC = () => {
    const { isAuthenticated, projects, requests, addProject, updateProject, deleteProject, updateRequestStatus, logout } = useData();
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };
    
    if (!isAuthenticated) return null;

    const stats = {
        totalProjects: projects.length,
        pendingRequests: requests.filter(r => r.status === RequestStatus.PENDING).length,
        completedProjects: requests.filter(r => r.status === RequestStatus.COMPLETED).length
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-6xl mx-auto animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">{t('adminPanel')}</h1>
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors">Logout</button>
            </div>

            <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="-mb-px flex space-x-8 rtl:space-x-reverse" aria-label="Tabs">
                    <button onClick={() => setActiveTab('dashboard')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'dashboard' ? 'border-primary-500 text-primary-600 dark:text-primary-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200'}`}>{t('dashboard')}</button>
                    <button onClick={() => setActiveTab('projects')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'projects' ? 'border-primary-500 text-primary-600 dark:text-primary-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200'}`}>{t('manageProjects')}</button>
                    <button onClick={() => setActiveTab('requests')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'requests' ? 'border-primary-500 text-primary-600 dark:text-primary-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200'}`}>{t('manageRequests')}</button>
                </nav>
            </div>

            <div className="mt-8">
                {activeTab === 'dashboard' && <Dashboard stats={stats} />}
                {activeTab === 'projects' && <ProjectManager projects={projects} addProject={addProject} updateProject={updateProject} deleteProject={deleteProject} />}
                {activeTab === 'requests' && <RequestManager requests={requests} updateRequestStatus={updateRequestStatus} />}
            </div>
        </div>
    );
};

const Dashboard: React.FC<{ stats: { totalProjects: number, pendingRequests: number, completedProjects: number } }> = ({ stats }) => {
    const { t } = useLanguage();
    return (
        <div>
            <h2 className="text-2xl font-semibold mb-4">{t('dashboard')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg text-center">
                    <p className="text-4xl font-bold text-primary-600 dark:text-primary-400">{stats.totalProjects}</p>
                    <p className="text-gray-500 dark:text-gray-400">{t('totalProjects')}</p>
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg text-center">
                    <p className="text-4xl font-bold text-primary-600 dark:text-primary-400">{stats.pendingRequests}</p>
                    <p className="text-gray-500 dark:text-gray-400">{t('pendingRequests')}</p>
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg text-center">
                    <p className="text-4xl font-bold text-primary-600 dark:text-primary-400">{stats.completedProjects}</p>
                    <p className="text-gray-500 dark:text-gray-400">{t('completedProjects')}</p>
                </div>
            </div>
        </div>
    );
};

const ProjectManager: React.FC<{ projects: Project[], addProject: Function, updateProject: Function, deleteProject: Function }> = ({ projects, addProject, updateProject, deleteProject }) => {
    const { t } = useLanguage();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [liveUrl, setLiveUrl] = useState('');
    const [tags, setTags] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [projectToDelete, setProjectToDelete] = useState<string | null>(null);

    const resetForm = () => {
        setTitle(''); setDescription(''); setImageUrl(''); setLiveUrl(''); setTags(''); setEditingId(null);
    };

    const handleEdit = (project: Project) => {
        setEditingId(project.id);
        setTitle(project.title);
        setDescription(project.description);
        setImageUrl(project.imageUrl);
        setLiveUrl(project.liveUrl || '');
        setTags(project.tags.join(', '));
        window.scrollTo(0, 0);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setImageUrl(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !description || !imageUrl) return;
        const projectData = { title, description, imageUrl, liveUrl, tags: tags.split(',').map(tag => tag.trim()) };
        if (editingId) {
            updateProject(editingId, projectData);
        } else {
            addProject(projectData);
        }
        resetForm();
    };

    const openDeleteModal = (id: string) => {
        setProjectToDelete(id);
        setIsModalOpen(true);
    };

    const confirmDelete = () => {
        if (projectToDelete) {
            deleteProject(projectToDelete);
        }
        setIsModalOpen(false);
        setProjectToDelete(null);
    };

    return (
        <div>
            <h2 className="text-2xl font-semibold mb-4">{editingId ? t('editProject') : t('addProject')}</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 border rounded-lg dark:border-gray-700 mb-8">
                <input type="text" placeholder={t('projectTitle')} value={title} onChange={e => setTitle(e.target.value)} required className="w-full p-2 bg-gray-50 dark:bg-gray-700 border rounded"/>
                <input type="text" placeholder={t('liveUrl')} value={liveUrl} onChange={e => setLiveUrl(e.target.value)} className="w-full p-2 bg-gray-50 dark:bg-gray-700 border rounded"/>
                <textarea placeholder={t('projectDescription')} value={description} onChange={e => setDescription(e.target.value)} required className="md:col-span-2 w-full p-2 bg-gray-50 dark:bg-gray-700 border rounded" rows={4}/>
                <input type="text" placeholder={t('tags')} value={tags} onChange={e => setTags(e.target.value)} required className="w-full p-2 bg-gray-50 dark:bg-gray-700 border rounded"/>
                <div>
                    <label className="block text-sm font-medium mb-1">{t('projectImage')}</label>
                    <input type="file" onChange={handleImageUpload} required={!editingId} className="w-full text-sm"/>
                    {editingId && imageUrl && <img src={imageUrl} alt="preview" className="mt-2 h-20 rounded"/>}
                </div>
                <div className="md:col-span-2 flex items-center space-x-4 rtl:space-x-reverse">
                    <button type="submit" className="bg-primary-600 text-white p-2 rounded hover:bg-primary-700 w-full">{editingId ? t('updateProject') : t('saveProject')}</button>
                    {editingId && <button type="button" onClick={resetForm} className="bg-gray-500 text-white p-2 rounded hover:bg-gray-600 w-full">{t('cancelEdit')}</button>}
                </div>
            </form>

            <h2 className="text-2xl font-semibold mb-4">{t('manageProjects')}</h2>
            <div className="space-y-4">
                {projects.length > 0 ? projects.map(p => (
                    <div key={p.id} className="flex items-center justify-between p-4 border rounded-lg dark:border-gray-700">
                        <span className="font-medium">{p.title}</span>
                        <div className="flex space-x-2 rtl:space-x-reverse">
                            <button onClick={() => handleEdit(p)} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600"><PencilIcon className="w-5 h-5 text-blue-500"/></button>
                            <button onClick={() => openDeleteModal(p.id)} className="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600">{t('delete')}</button>
                        </div>
                    </div>
                )) : <p>{t('noProjects')}</p>}
            </div>
            <ConfirmationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onConfirm={confirmDelete} title={t('deleteConfirmationTitle')} message={t('deleteConfirmationMessage')} />
        </div>
    )
};

const RequestManager: React.FC<{ requests: CollaborationRequest[], updateRequestStatus: Function }> = ({ requests, updateRequestStatus }) => {
    const { t } = useLanguage();
    
    const statusColor = (status: RequestStatus) => {
        switch(status){
            case RequestStatus.PENDING: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
            case RequestStatus.APPROVED: return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
            case RequestStatus.COMPLETED: return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
            case RequestStatus.REJECTED: return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
        }
    }

    const statusText = (status: RequestStatus) => t(status);

    return (
        <div className="space-y-4">
            {requests.length > 0 ? requests.map(r => (
                <div key={r.id} className="p-4 border rounded-lg dark:border-gray-700">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-bold">{r.name} <span className="font-normal text-gray-500 dark:text-gray-400">&lt;{r.email}&gt;</span></p>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">{r.message}</p>
                        </div>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColor(r.status)}`}>{statusText(r.status)}</span>
                    </div>
                    {r.status === RequestStatus.PENDING && (
                         <div className="flex space-x-2 rtl:space-x-reverse mt-4">
                            <button onClick={() => updateRequestStatus(r.id, RequestStatus.APPROVED)} className="bg-green-500 text-white px-3 py-1 text-sm rounded hover:bg-green-600">{t('approve')}</button>
                            <button onClick={() => updateRequestStatus(r.id, RequestStatus.REJECTED)} className="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600">{t('reject')}</button>
                        </div>
                    )}
                    {r.status === RequestStatus.APPROVED && (
                         <div className="flex space-x-2 rtl:space-x-reverse mt-4">
                            <button onClick={() => updateRequestStatus(r.id, RequestStatus.COMPLETED)} className="bg-primary-500 text-white px-3 py-1 text-sm rounded hover:bg-primary-600">{t('complete')}</button>
                        </div>
                    )}
                </div>
            )) : <p>{t('noRequests')}</p>}
        </div>
    )
};

export default AdminPage;
   