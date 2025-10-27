
import React, { useState, useEffect } from 'react';
import { ForumPost } from '../types';
import { fetchForumPosts } from '../services/forumService';
import ForumPostCard from '../components/ForumPostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import CreatePostModal from '../components/CreatePostModal';

const ForumScreen: React.FC = () => {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const getPosts = async () => {
      setIsLoading(true);
      const postData = await fetchForumPosts();
      setPosts(postData);
      setIsLoading(false);
    };

    getPosts();
  }, []);

  const handleCreatePost = (newPostData: { title: string; content: string; tags: string[] }) => {
    const newPost: ForumPost = {
      id: `post${Date.now()}`,
      author: 'You',
      authorHandle: '@new_user',
      avatarUrl: 'https://i.pravatar.cc/48?u=newUser',
      createdAt: 'Just now',
      upvotes: 0,
      commentsCount: 0,
      ...newPostData,
    };
    setPosts([newPost, ...posts]);
    setIsModalOpen(false);
  };

  return (
    <div className="relative">
      <div className="p-4">
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          posts.map((post, index) => <ForumPostCard key={post.id} post={post} index={index} />)
        )}
      </div>
      <button
        onClick={() => setIsModalOpen(true)}
        aria-label="Create new post"
        className="fixed bottom-24 right-4 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-transform duration-300 ease-in-out hover:scale-110 active:scale-95 z-20"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
      {isModalOpen && <CreatePostModal onClose={() => setIsModalOpen(false)} onSubmit={handleCreatePost} />}
    </div>
  );
};

export default ForumScreen;