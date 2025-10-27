
import React from 'react';
import { ForumPost } from '../types';

interface ForumPostCardProps {
  post: ForumPost;
  index: number;
}

const ForumPostCard: React.FC<ForumPostCardProps> = ({ post, index }) => {
  return (
    <div
      className="bg-gray-800 rounded-lg shadow-lg p-4 mb-4 transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-green-400/20 cursor-pointer"
      style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`, opacity: 0 }}
    >
      <div className="flex items-center mb-3">
        <img src={post.avatarUrl} alt={post.author} className="w-10 h-10 rounded-full mr-3" />
        <div className="flex-grow">
          <p className="font-bold text-white">{post.author}</p>
          <p className="text-sm text-gray-400">{post.authorHandle}</p>
        </div>
        <span className="text-xs text-gray-500">{post.createdAt}</span>
      </div>
      <h3 className="font-bold text-lg text-green-400 mb-2">{post.title}</h3>
      <p className="text-gray-300 text-sm mb-4 line-clamp-3">{post.content}</p>
      
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map(tag => (
            <span key={tag} className="bg-gray-700 text-green-400 text-xs font-semibold px-2.5 py-1 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center text-gray-400 text-sm">
        <div className="flex items-center mr-6 hover:text-green-400 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333V17a1 1 0 001 1h8a1 1 0 001-1v-6.667a2.25 2.25 0 00-.75-1.666l-2.25-2.25a2.25 2.25 0 00-3.182 0l-2.25 2.25A2.25 2.25 0 006 10.333z" />
          </svg>
          <span>{post.upvotes}</span>
        </div>
        <div className="flex items-center hover:text-green-400 transition-colors">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z" clipRule="evenodd" />
          </svg>
          <span>{post.commentsCount}</span>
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
        .line-clamp-3 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 3;
        }
      `}</style>
    </div>
  );
};

export default ForumPostCard;