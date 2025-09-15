import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { pollAPI } from '../services/api';

const MyPolls = () => {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMyPolls();
  }, []);

  const fetchMyPolls = async () => {
    try {
      const response = await pollAPI.getMyPolls();
      setPolls(response.data);
    } catch (err) {
      setError('Failed to fetch your polls');
    } finally {
      setLoading(false);
    }
  };

  const handleClosePoll = async (pollId) => {
    try {
      await pollAPI.closePoll(pollId);
      fetchMyPolls(); // Refresh the list
    } catch (err) {
      setError('Failed to close poll');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your polls...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Polls</h1>
          <Link
            to="/create-poll"
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            Create New Poll
          </Link>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {polls.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg mb-4">You haven't created any polls yet</p>
            <Link
              to="/create-poll"
              className="bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700"
            >
              Create Your First Poll
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {polls.map((poll) => (
              <div key={poll.id} className="bg-white rounded-lg shadow-md p-6">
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
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    poll.privacy === 'PUBLIC' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {poll.privacy}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-4">
                  Created: {new Date(poll.createdAt).toLocaleDateString()}
                </p>
                
                <div className="flex flex-col space-y-2">
                  <Link
                    to={`/poll/${poll.id}/results`}
                    className="bg-primary-500 text-white text-center py-2 px-4 rounded hover:bg-primary-600 transition-colors"
                  >
                    View Results
                  </Link>
                  
                  {poll.status === 'OPEN' && (
                    <>
                      <Link
                        to={`/poll/${poll.id}`}
                        className="bg-green-500 text-white text-center py-2 px-4 rounded hover:bg-green-600 transition-colors"
                      >
                        Vote
                      </Link>
                      
                      <button
                        onClick={() => handleClosePoll(poll.id)}
                        className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition-colors"
                      >
                        Close Poll
                      </button>
                    </>
                  )}
                  
                  {poll.privacy === 'PRIVATE' && (
                    <div className="text-xs text-gray-500 mt-2">
                      Share link: {window.location.origin}/poll/{poll.id}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPolls;