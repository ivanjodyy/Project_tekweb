import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import FilmDetailModal from '../components/FilmDetailModal'

export default function Admin() {
  const { token } = useAuth()
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingFilm, setEditingFilm] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    synopsis: '',
    genre: '',
    year: '',
    rating: '',
    poster_url: ''
  })
  const [selectedFilm, setSelectedFilm] = useState(null)

  const API_URL = import.meta.env.VITE_API_URL

  useEffect(() => {
    fetchFilms()
  }, [])

  const fetchFilms = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/films`)
      const data = await response.json()
      setFilms(data)
    } catch (err) {
      console.error('Error fetching films:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const method = editingFilm ? 'PUT' : 'POST'
      const url = editingFilm ? `${API_URL}/films/${editingFilm.id}` : `${API_URL}/films`

      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          year: parseInt(formData.year),
          rating: parseFloat(formData.rating)
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        alert(`Error: ${errorData.message || 'Operation failed'}`)
        return
      }

      alert(editingFilm ? 'Film updated successfully!' : 'Film added successfully!')
      setFormData({ title: '', synopsis: '', genre: '', year: '', rating: '', poster_url: '' })
      setEditingFilm(null)
      setShowForm(false)
      fetchFilms()
    } catch (err) {
      alert('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (film) => {
    setEditingFilm(film)
    setFormData({
      title: film.title,
      synopsis: film.synopsis,
      genre: film.genre,
      year: film.year,
      rating: film.rating,
      poster_url: film.poster_url
    })
    setShowForm(true)
  }

  const handleDelete = async (filmId) => {
    if (!confirm('Are you sure you want to delete this film?')) return

    try {
      const response = await fetch(`${API_URL}/films/${filmId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        }
      })

      if (!response.ok) {
        alert('Delete failed')
        return
      }

      alert('Film deleted successfully!')
      fetchFilms()
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  const handleCancelEdit = () => {
    setEditingFilm(null)
    setFormData({ title: '', synopsis: '', genre: '', year: '', rating: '', poster_url: '' })
    setShowForm(false)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl p-6 bg-gradient-to-r from-red-100 to-orange-100">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <p className="text-sm text-zinc-600">Kelola film database</p>
      </div>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          + Tambah Film Baru
        </button>
      )}

      {showForm && (
        <div className="bg-white p-6 rounded-lg border shadow-md">
          <h2 className="text-xl font-bold mb-4">
            {editingFilm ? 'Edit Film' : 'Tambah Film Baru'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Judul"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              className="w-full px-3 py-2 border rounded-lg"
            />
            <textarea
              placeholder="Sinopsis"
              value={formData.synopsis}
              onChange={(e) => setFormData({ ...formData, synopsis: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
              rows="3"
            />
            <input
              type="text"
              placeholder="Genre (cth: Action, Drama)"
              value={formData.genre}
              onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            />
            <input
              type="number"
              placeholder="Tahun"
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            />
            <input
              type="number"
              placeholder="Rating (0-10)"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
              step="0.1"
              max="10"
              className="w-full px-3 py-2 border rounded-lg"
            />
            <input
              type="url"
              placeholder="URL Poster"
              value={formData.poster_url}
              onChange={(e) => setFormData({ ...formData, poster_url: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {editingFilm ? 'Update Film' : 'Tambah Film'}
              </button>
              <button
                type="button"
                onClick={handleCancelEdit}
                className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      {loading && <div className="text-center py-8">Memuat...</div>}

      {!loading && films.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-lg font-bold">Daftar Film ({films.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {films.map(film => (
              <div key={film.id} className="border rounded-lg p-4 bg-white shadow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold">{film.title}</h3>
                  <span className="text-sm text-yellow-600 font-semibold">★ {film.rating}</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{film.genre} ({film.year})</p>
                <p className="text-sm text-gray-700 mb-3 line-clamp-2">{film.synopsis}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedFilm({
                        id: film.id,
                        title: film.title,
                        year: film.year,
                        genre: film.genre,
                        overview: film.synopsis,
                        poster_url: film.poster_url,
                        rating: film.rating
                      })
                    }}
                    className="px-2 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Lihat
                  </button>
                  <button
                    onClick={() => handleEdit(film)}
                    className="px-2 py-1 text-sm bg-yellow-500 text-white rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(film.id)}
                    className="px-2 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedFilm && (
        <FilmDetailModal
          film={selectedFilm}
          onClose={() => {
            setSelectedFilm(null)
          }}
        />
      )}
    </div>
  )
}
