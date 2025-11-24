import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ReviewModal from './ReviewModal';

export default function FilmDetailModal({ film, onClose, onWatchlistChange }) {
  const { isAuthenticated, token } = useAuth();
  const [inWatchlist, setInWatchlist] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    if (isAuthenticated && film) {
      checkWatchlist();
    }
  }, [film, isAuthenticated]);

  const checkWatchlist = async () => {
    try {
      const authToken = token || localStorage.getItem('auth_token');
      const response = await fetch(`${API_URL}/watchlist/check/${film.id}`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Accept': 'application/json'
        }
      });
      if (response.ok) {
        const data = await response.json();
        setInWatchlist(data.in_watchlist);
      }
    } catch (err) {
      console.error('Check watchlist error:', err);
    }
  };

  const handleWatchlistToggle = async () => {
    if (!isAuthenticated) {
      alert('Silakan login terlebih dahulu');
      return;
    }

    try {
      const authToken = token || localStorage.getItem('auth_token');
      
      if (inWatchlist) {
        // Remove from watchlist
        const response = await fetch(`${API_URL}/watchlist/${film.id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${authToken}`,
            'Accept': 'application/json'
          }
        });
        if (response.ok) {
          setInWatchlist(false);
          if (onWatchlistChange) onWatchlistChange();
        }
      } else {
        // Add to watchlist
        const response = await fetch(`${API_URL}/watchlist`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({ film_id: film.id })
        });
        if (response.ok) {
          setInWatchlist(true);
          if (onWatchlistChange) onWatchlistChange();
        }
      }
    } catch (err) {
      console.error('Watchlist toggle error:', err);
      alert('Gagal mengubah watchlist');
    }
  };

  const handleReviewClick = () => {
    if (!isAuthenticated) {
      alert('Silakan login terlebih dahulu');
      return;
    }
    setShowReviewModal(true);
  };

  // Don't render modal if no film selected
  if (!film) {
    return null;
  }

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-gray-900 rounded-lg overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 hover:bg-opacity-75 text-white rounded-full w-8 h-8 flex items-center justify-center transition-all"
          >
            ✕
          </button>

          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
            {/* Poster */}
            <div>
              <img
                src={film.poster_url || film.poster}
                alt={film.title}
                className="w-full h-auto rounded-lg shadow-lg object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x400?text=No+Image'
                }}
              />
            </div>

            {/* Info */}
            <div className="space-y-4">
              <div>
                <h1 className="text-3xl font-bold text-white">{film.title}</h1>
                <p className="text-gray-400">({film.year})</p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-yellow-400">★ {film.rating}</span>
                <span className="text-gray-400">/10</span>
              </div>

              {/* Genre */}
              {film.genre && (
                <div>
                  <p className="text-sm text-gray-400 mb-2">Genre</p>
                  <div className="flex flex-wrap gap-2">
                    {typeof film.genre === 'string'
                      ? film.genre.split(',').map((g, i) => (
                          <span key={i} className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
                            {g.trim()}
                          </span>
                        ))
                      : Array.isArray(film.genre)
                      ? film.genre.map((g, i) => (
                          <span key={i} className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
                            {g}
                          </span>
                        ))
                      : null}
                  </div>
                </div>
              )}

              {/* Synopsis */}
              <div>
                <p className="text-sm text-gray-400 mb-2 font-semibold">Sinopsis</p>
                <p className="text-gray-300 leading-relaxed">{film.overview || film.synopsis}</p>
              </div>

              {/* Buttons */}
              <div className="flex gap-2 pt-4">
                <button
                  onClick={handleWatchlistToggle}
                  className={`flex-1 font-semibold py-2 px-4 rounded-lg transition-colors ${
                    inWatchlist
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {inWatchlist ? '♥ Hapus dari Watchlist' : '♡ Tambah Ke Watchlist'}
                </button>
                <button
                  onClick={handleReviewClick}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  ✎ Tulis Review
                </button>
              </div>

              {/* Close Button (Mobile) */}
              <button
                onClick={onClose}
                className="w-full md:hidden bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>

      {showReviewModal && (
        <ReviewModal
          film={film}
          onClose={() => setShowReviewModal(false)}
          onReviewSubmit={() => {
            setShowReviewModal(false);
          }}
        />
      )}
    </>
  )
}
