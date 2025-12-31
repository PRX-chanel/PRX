
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
    content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
    return (
        <div className="prose prose-lg dark:prose-invert max-w-none 
                        prose-headings:font-bold prose-headings:text-primary-800 dark:prose-headings:text-primary-300
                        prose-a:text-primary-600 dark:prose-a:text-primary-400 hover:prose-a:underline
                        prose-strong:font-semibold
                        prose-ul:list-disc prose-ul:ms-8
                        prose-ol:list-decimal prose-ol:ms-8
                        prose-blockquote:border-s-4 prose-blockquote:border-primary-500 prose-blockquote:ps-4 prose-blockquote:italic">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {content}
            </ReactMarkdown>
        </div>
    );
};

export default MarkdownRenderer;
   