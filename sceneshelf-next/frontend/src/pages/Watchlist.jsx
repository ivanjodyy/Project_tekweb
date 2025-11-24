import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import FilmDetailModal from '../components/FilmDetailModal';

export default function Watchlist() {
  const { isAuthenticated, token } = useAuth();
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFilm, setSelectedFilm] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    if (!isAuthenticated) return;
    fetchWatchlist();
  }, [isAuthenticated]);

  const fetchWatchlist = async () => {
    try {
      setLoading(true);
      const authToken = token || localStorage.getItem('auth_token');
      const response = await fetch(`${API_URL}/watchlist`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) throw new Error('Failed to fetch watchlist');
      const data = await response.json();
      setFilms(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Watchlist fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromWatchlist = async (filmId) => {
    try {
      const authToken = token || localStorage.getItem('auth_token');
      const response = await fetch(`${API_URL}/watchlist/${filmId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setFilms(films.filter(f => f.id !== filmId));
      }
    } catch (err) {
      console.error('Remove from watchlist error:', err);
    }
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
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2">Daftar Tonton Saya</h1>
        <p className="text-gray-400 mb-8">Film yang ingin kamu tonton</p>

        {error && (
          <div className="bg-red-500 text-white p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {films.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-xl mb-4">Watchlist kamu masih kosong</p>
            <a href="/explore" className="text-blue-500 hover:text-blue-400 underline">
              Tambah film ke watchlist
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {films.map((film) => (
              <div
                key={film.id}
                className="group relative overflow-hidden rounded-lg cursor-pointer"
                onClick={() => setSelectedFilm(film)}
              >
                <img
                  src={film.poster_url}
                  alt={film.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white font-bold text-lg mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {film.title}
                  </h3>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFromWatchlist(film.id);
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Hapus dari Watchlist
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedFilm && (
        <FilmDetailModal
          film={selectedFilm}
          onClose={() => setSelectedFilm(null)}
          onWatchlistChange={() => {
            fetchWatchlist();
          }}
        />
      )}
    </div>
  );
}
