import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Feed() {
  const { isAuthenticated, token } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    if (!isAuthenticated) return;
    fetchFeed();
  }, [isAuthenticated]);

  const fetchFeed = async () => {
    try {
      setLoading(true);
      const authToken = token || localStorage.getItem('auth_token');
      const response = await fetch(`${API_URL}/feed`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) throw new Error('Failed to fetch feed');
      const data = await response.json();
      setReviews(Array.isArray(data) ? data : data.data || []);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Feed fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(10 - rating);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Silakan login terlebih dahulu</h2>
          <a href="/login" className="text-blue-500 hover:text-blue-400">Pergi ke Login</a>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2">Feed Review</h1>
        <p className="text-gray-400 mb-8">Ulasan dari pengguna lain</p>

        {error && (
          <div className="bg-red-500 text-white p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {reviews.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-xl">Tidak ada review saat ini</p>
          </div>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div>
                      <h3 className="text-white font-bold text-lg">{review.user.name}</h3>
                      <p className="text-gray-400 text-sm">{review.user.email}</p>
                    </div>
                  </div>
                  <span className="text-yellow-400 font-bold text-lg">
                    {renderStars(review.rating)}
                  </span>
                </div>

                {review.film && (
                  <div className="flex gap-4 mb-4 pb-4 border-b border-gray-700">
                    <img
                      src={review.film.poster_url}
                      alt={review.film.title}
                      className="w-12 h-16 object-cover rounded"
                    />
                    <div>
                      <p className="text-white font-semibold">{review.film.title}</p>
                      <p className="text-gray-400 text-sm">Rating: {review.film.rating}/10</p>
                    </div>
                  </div>
                )}

                <p className="text-gray-300 mb-3">{review.comment}</p>

                <p className="text-gray-500 text-sm">
                  {new Date(review.created_at).toLocaleDateString('id-ID', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}