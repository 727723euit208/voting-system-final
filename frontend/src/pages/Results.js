import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { pollAPI } from '../services/api';

const Results = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResults();
    const interval = setInterval(fetchResults, 5000); // Auto-refresh every 5 seconds
    return () => clearInterval(interval);
  }, [id]);

  const fetchResults = async () => {
    try {
      const response = await pollAPI.getResults(id);
      setResults(response.data);
    } catch (err) {
      setError('Failed to fetch results');
    } finally {
      setLoading(false);
    }
  };

  const getPercentage = (votes, total) => {
    if (total === 0) return 0;
    return Math.round((votes / total) * 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  if (error || !results) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {error || 'Results not found'}
          </h2>
          <button
            onClick={() => navigate('/')}
            className="bg-primary-500 text-white px-4 py-2 rounded hover:bg-primary-600"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Poll Results
            </h1>
            <h2 className="text-lg text-gray-700 mb-4">
              {results.poll.question}
            </h2>
            
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span className={`px-2 py-1 rounded-full text-xs ${
                results.poll.status === 'OPEN' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {results.poll.status}
              </span>
              <span>Total Votes: {results.totalVotes}</span>
              <span>Created: {new Date(results.poll.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="space-y-4">
            {results.options.map((option) => {
              const percentage = getPercentage(option.voteCount, results.totalVotes);
              
              return (
                <div key={option.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-900">{option.text}</span>
                    <span className="text-sm text-gray-600">
                      {option.voteCount} votes ({percentage}%)
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-primary-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex space-x-4">
            {results.poll.status === 'OPEN' && (
              <button
                onClick={() => navigate(`/poll/${id}`)}
                className="bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Vote Now
              </button>
            )}
            
            <button
              onClick={() => navigate('/')}
              className="bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Back to Home
            </button>
          </div>

          {results.poll.status === 'OPEN' && (
            <div className="mt-4 text-sm text-gray-500">
              Results update automatically every 5 seconds
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Results;