
import React from 'react';
import { NewsArticle } from '../types';

interface NewsCardProps {
  article: NewsArticle;
  index: number;
}

const NewsCard: React.FC<NewsCardProps> = ({ article, index }) => {
  return (
    <a 
      href={article.url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="block bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-green-400/20 transition-all duration-300 ease-in-out transform hover:-translate-y-1 group"
      style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`, opacity: 0 }}
    >
      <img src={article.imageUrl} alt={article.title} className="w-full h-32 object-cover" />
      <div className="p-4">
        <h3 className="font-bold text-md text-gray-100 group-hover:text-green-400 transition-colors duration-200">{article.title}</h3>
        <div className="flex justify-between items-center mt-3 text-xs text-gray-400">
          <span>{article.source}</span>
          <span>{article.publishedAt}</span>
        </div>
      </div>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </a>
  );
};

export default NewsCard;
