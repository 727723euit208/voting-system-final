import React, { useState, useEffect } from 'react';
import { pollAPI } from '../services/api';
import PollCard from '../components/PollCard';

const Home = () => {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPublicPolls();
  }, []);

  const fetchPublicPolls = async () => {
    try {
      const response = await pollAPI.getPublicPolls();
      setPolls(response.data);
    } catch (err) {
      setError('Failed to fetch polls');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading polls...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to VotingSystem
          </h1>
          <p className="text-xl text-gray-600">
            Create polls, vote, and see real-time results
          </p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Public Polls ({polls.length})
          </h2>
        </div>

        {polls.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No public polls available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {polls.map((poll) => (
              <PollCard key={poll.id} poll={poll} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;