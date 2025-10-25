import React from 'react';

export const Logo: React.FC = () => (
  <div className="w-14 h-14 flex-shrink-0" aria-label="AI Spark Logo">
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Brain outline */}
      <path
        d="M17.5 4.5C17.5 6.433 16.09 8 14.333 8H9.667C7.91 8 6.5 6.433 6.5 4.5C6.5 2.567 7.91 1 9.667 1H14.333C16.09 1 17.5 2.567 17.5 4.5Z"
        className="stroke-gray-800 dark:stroke-gray-200"
        strokeWidth="1.5"
      />
      <path
        d="M19.333 12C20.803 12 22 10.88 22 9.5C22 8.12 20.803 7 19.333 7H17.5"
        className="stroke-gray-800 dark:stroke-gray-200"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M4.667 12C3.197 12 2 10.88 2 9.5C2 8.12 3.197 7 4.667 7H6.5"
        className="stroke-gray-800 dark:stroke-gray-200"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M17.5 19.5C17.5 21.433 16.09 23 14.333 23H9.667C7.91 23 6.5 21.433 6.5 19.5C6.5 17.567 7.91 16 9.667 16H14.333C16.09 16 17.5 17.567 17.5 19.5Z"
        className="stroke-gray-800 dark:stroke-gray-200"
        strokeWidth="1.5"
      />
      <path
        d="M19.333 18H17.5"
        className="stroke-gray-800 dark:stroke-gray-200"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6.5 18H4.667"
        className="stroke-gray-800 dark:stroke-gray-200"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M12 8V16" className="stroke-gray-800 dark:stroke-gray-200" strokeWidth="1.5" />
      
      {/* Spark */}
      <path
        d="M12 9.5L13.25 12L16 13L13.25 14L12 16.5L10.75 14L8 13L10.75 12L12 9.5Z"
        className="fill-orange-500"
      />
    </svg>
  </div>
);
