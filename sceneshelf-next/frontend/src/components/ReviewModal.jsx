import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function ReviewModal({ film, onClose, onReviewSubmit }) {
  const { token } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState([]);
  const [userReview, setUserReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'form'

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    if (film) {
      fetchReviews();
      fetchUserReview();
    }
  }, [film]);

  const fetchReviews = async () => {
    try {
      const response = await fetch(`${API_URL}/films/${film.id}/reviews`);
      if (response.ok) {
        const data = await response.json();
        setReviews(data);
      }
    } catch (err) {
      console.error('Fetch reviews error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserReview = async () => {
    try {
      const authToken = token || localStorage.getItem('auth_token');
      if (!authToken) return;

      const response = await fetch(`${API_URL}/films/${film.id}/my-review`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Accept': 'application/json'
        }
      });
      if (response.ok) {
        const data = await response.json();
        if (data) {
          setUserReview(data);
          setRating(data.rating);
          setComment(data.comment);
          setActiveTab('form');
        }
      }
    } catch (err) {
      console.error('Fetch user review error:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      alert('Silakan masukkan komentar');
      return;
    }

    try {
      setSubmitting(true);
      const authToken = token || localStorage.getItem('auth_token');
      
      const response = await fetch(`${API_URL}/films/${film.id}/reviews`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          rating: parseInt(rating),
          comment
        })
      });

      if (response.ok) {
        alert(userReview ? 'Review diperbarui' : 'Review berhasil dibuat');
        await fetchReviews();
        await fetchUserReview();
        setActiveTab('all');
        if (onReviewSubmit) onReviewSubmit();
      }
    } catch (err) {
      console.error('Submit review error:', err);
      alert('Gagal menyimpan review');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Hapus review ini?')) return;

    try {
      const authToken = token || localStorage.getItem('auth_token');
      
      const response = await fetch(`${API_URL}/films/${film.id}/reviews`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        alert('Review dihapus');
        setUserReview(null);
        setRating(5);
        setComment('');
        await fetchReviews();
      }
    } catch (err) {
      console.error('Delete review error:', err);
      alert('Gagal menghapus review');
    }
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(10 - rating);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700 sticky top-0 bg-gray-900">
          <div className="flex items-center gap-4">
            <img src={film.poster_url} alt={film.title} className="w-12 h-16 object-cover rounded" />
            <div>
              <h2 className="text-white font-bold">{film.title}</h2>
              <p className="text-gray-400 text-sm">{reviews.length} ulasan</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-700 px-6">
          <button
            onClick={() => setActiveTab('all')}
            className={`py-3 px-4 font-semibold transition-colors ${
              activeTab === 'all'
                ? 'text-blue-500 border-b-2 border-blue-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Semua Review ({reviews.length})
          </button>
          <button
            onClick={() => setActiveTab('form')}
            className={`py-3 px-4 font-semibold transition-colors ${
              activeTab === 'form'
                ? 'text-blue-500 border-b-2 border-blue-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {userReview ? 'Edit Review' : 'Buat Review'}
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'form' ? (
            // Form Tab
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Rating Input */}
              <div>
                <label className="block text-white font-semibold mb-2">Rating</label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full"
                  />
                  <span className="text-yellow-400 font-bold text-lg">
                    {renderStars(parseInt(rating))}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mt-1">{rating}/10</p>
              </div>

              {/* Comment Input */}
              <div>
                <label className="block text-white font-semibold mb-2">Komentar</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tuliskan pengalaman menonton film ini..."
                  className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-blue-500 outline-none resize-none"
                  rows="4"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 text-white py-2 rounded-lg font-semibold transition-colors"
                >
                  {submitting ? 'Menyimpan...' : userReview ? 'Perbarui Review' : 'Posting Review'}
                </button>
                {userReview && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="px-4 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition-colors"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </form>
          ) : (
            // All Reviews Tab
            loading ? (
              <p className="text-gray-400">Loading...</p>
            ) : reviews.length === 0 ? (
              <p className="text-gray-400 text-center py-8">Belum ada review untuk film ini</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-white font-semibold">{review.user.name}</p>
                        <p className="text-gray-400 text-xs">{review.user.email}</p>
                      </div>
                      <span className="text-yellow-400 text-sm">
                        {renderStars(review.rating)}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm mb-2">{review.comment}</p>
                    <p className="text-gray-500 text-xs">
                      {new Date(review.created_at).toLocaleDateString('id-ID')}
                    </p>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
