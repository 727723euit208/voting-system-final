import React from 'react';
import { Link } from 'react-router-dom';

const PollCard = ({ poll }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        {poll.question}
      </h3>
      
      <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
        <span className={`px-2 py-1 rounded-full text-xs ${
          poll.status === 'OPEN' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {poll.status}
        </span>
        <span>{formatDate(poll.createdAt)}</span>
      </div>
      
      <div className="flex space-x-2">
        <Link
          to={`/poll/${poll.id}`}
          className="flex-1 bg-primary-500 text-white text-center py-2 px-4 rounded hover:bg-primary-600 transition-colors"
        >
          {poll.status === 'OPEN' ? 'Vote' : 'View Results'}
        </Link>
        <Link
          to={`/poll/${poll.id}/results`}
          className="flex-1 bg-gray-500 text-white text-center py-2 px-4 rounded hover:bg-gray-600 transition-colors"
        >
          Results
        </Link>
      </div>
    </div>
  );
};

export default PollCard;