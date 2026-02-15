
import React, { useState } from 'react';

// Single-file React component to display a social media feed clone using Tailwind CSS.
// The component is fully self-contained, including mock data, a dark mode toggle,
// and all styling within this file.

const mockPosts = [
  {
    id: 1,
    author: 'Jane Doe',
    avatar: 'https://placehold.co/40x40/594a96/ffffff?text=JD',
    timestamp: '2 hours ago',
    content: 'Feeling great today! Just finished a fantastic project. What are you all working on?',
    image: 'https://placehold.co/600x400/394c5e/ffffff?text=Project+Image',
  },
  {
    id: 2,
    author: 'John Smith',
    avatar: 'https://placehold.co/40x40/a292d3/ffffff?text=JS',
    timestamp: '5 hours ago',
    content: 'Just enjoying the beautiful sunset. Hope everyone is having a good day!  What are your favorite places to watch the sunset?',
    image: 'https://placehold.co/600x400/984b43/ffffff?text=Sunset',
  },
  {
    id: 3,
    author: 'Sarah Lee',
    avatar: 'https://placehold.co/40x40/253648/ffffff?text=SL',
    timestamp: '1 day ago',
    content: 'This new recipe is amazing! I highly recommend trying it. #cooking #foodie',
    image: '',
  },
];

const Nav = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggles dark mode by updating state and the document class.
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark', !isDarkMode);
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-100 text-gray-900'}`}>
      {/* Header Section */}
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto py-4 px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">My Feed</h1>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none transition-colors"
          >
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </header>

      {/* Main Feed Container */}
      <main className="max-w-xl mx-auto py-8 px-4 space-y-6">
        {mockPosts.map(post => (
          <PostCard key={post.id} post={post} isDarkMode={isDarkMode} />
        ))}
      </main>
    </div>
  );
};

// PostCard Component to display individual posts.
const PostCard = ({ post, isDarkMode }) => {
  const cardClasses = `bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-colors`;
  const textClasses = `text-gray-900 dark:text-gray-100`;

  return (
    <div className={cardClasses}>
      {/* Post Header */}
      <div className="flex items-center p-4">
        <img src={post.avatar} alt={`${post.author}'s avatar`} className="w-10 h-10 rounded-full mr-3" />
        <div>
          <h3 className={`font-semibold text-lg ${textClasses}`}>{post.author}</h3>
          <p className="text-sm text-gray-500">{post.timestamp}</p>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-4">
        <p className={textClasses}>{post.content}</p>
      </div>

      {/* Post Image (if available) */}
      {post.image && (
        <div className="w-full max-h-96 overflow-hidden">
          <img
            src={post.image}
            alt="Post content"
            className="w-full h-auto object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/600x400/e2e8f0/4a5568?text=Image+Not+Found';
            }}
          />
        </div>
      )}

      {/* Post Actions (Likes, Comments) */}
      <div className="flex justify-around items-center p-4 border-t border-gray-200 dark:border-gray-700">
        <button className="flex items-center text-gray-500 hover:text-blue-500 dark:hover:text-blue-400 font-medium transition-colors">
          <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          Like
        </button>
        <button className="flex items-center text-gray-500 hover:text-blue-500 dark:hover:text-blue-400 font-medium transition-colors">
          <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 24 24"><path d="M22 4c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4zm-2 12H6l-2 2v-8h16v8z"/></svg>
          Comment
        </button>
      </div>
    </div>
  );
};

export default Nav;
