import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { pollAPI } from '../services/api';

const Poll = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [poll, setPoll] = useState(null);
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState('');
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchPoll();
    fetchResults();
  }, [id]);

  const fetchPoll = async () => {
    try {
      const response = await pollAPI.getPoll(id);
      setPoll(response.data);
    } catch (err) {
      setError('Failed to fetch poll');
    }
  };

  const fetchResults = async () => {
    try {
      const response = await pollAPI.getResults(id);
      setOptions(response.data.options);
    } catch (err) {
      setError('Failed to fetch poll options');
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (e) => {
    e.preventDefault();
    if (!selectedOption) {
      setError('Please select an option');
      return;
    }

    setVoting(true);
    setError('');

    try {
      await pollAPI.vote(id, { optionId: parseInt(selectedOption) });
      setSuccess('Vote recorded successfully!');
      fetchResults(); // Refresh results
      setTimeout(() => {
        navigate(`/poll/${id}/results`);
      }, 2000);
    } catch (err) {
      setError(err.response?.data || 'Failed to record vote');
    } finally {
      setVoting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading poll...</p>
        </div>
      </div>
    );
  }

  if (!poll) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Poll not found</h2>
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

  if (poll.status === 'CLOSED') {
    navigate(`/poll/${id}/results`);
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            {poll.question}
          </h1>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              {success}
            </div>
          )}

          <form onSubmit={handleVote} className="space-y-4">
            <div className="space-y-3">
              {options.map((option) => (
                <label
                  key={option.id}
                  className="flex items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="option"
                    value={option.id}
                    checked={selectedOption === option.id.toString()}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="mr-3 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-gray-900">{option.text}</span>
                </label>
              ))}
            </div>

            <div className="flex space-x-4 pt-4">
              <button
                type="submit"
                disabled={voting || !selectedOption}
                className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
              >
                {voting ? 'Voting...' : 'Cast Vote'}
              </button>
              
              <button
                type="button"
                onClick={() => navigate(`/poll/${id}/results`)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                View Results
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Poll;