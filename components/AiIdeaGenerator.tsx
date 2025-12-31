
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { useLanguage } from '../contexts/LanguageContext';
import MarkdownRenderer from './MarkdownRenderer';

const AiIdeaGenerator: React.FC = () => {
    const { t, language } = useLanguage();
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt) return;

        setLoading(true);
        setResult('');
        setError('');

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const model = 'gemini-3-flash-preview';
            
            const fullPrompt = `You are a creative web design consultant. A user wants a website for their business idea: "${prompt}".
            Suggest 3 distinct and creative website concepts for them.
            For each concept, describe the key features, a suggested design aesthetic, and a recommended technology stack.
            Present your response in clear, well-formatted Markdown.
            The response should be in ${language === 'fa' ? 'Persian' : 'English'}.`;

            const response = await ai.models.generateContent({
                model: model,
                contents: fullPrompt,
            });
            
            setResult(response.text);

        } catch (err: any) {
            console.error("Error generating content:", err);
            setError('Failed to get a response from the AI. Please check the API key and try again.');
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-4xl mx-auto space-y-6">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={t('yourBusinessIdea')}
                    className="flex-grow w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    disabled={loading}
                />
                <button
                    type="submit"
                    disabled={loading || !prompt}
                    className="px-8 py-3 font-semibold rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-primary-400 disabled:cursor-not-allowed transition-colors"
                >
                    {loading ? t('generating') : t('generateIdeas')}
                </button>
            </form>

            {error && <div className="text-center p-4 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md">{error}</div>}

            {loading && (
                <div className="flex justify-center items-center p-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                </div>
            )}

            {result && (
                <div className="mt-6">
                    <h3 className="text-xl font-semibold mb-4">{t('aiHereAreSomeIdeas')}</h3>
                    <MarkdownRenderer content={result} />
                </div>
            )}
        </div>
    );
};

export default AiIdeaGenerator;
   