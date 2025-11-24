import React, { useEffect, useState } from 'react'
import FilmCard from '../components/FilmCard'
import FilmDetailModal from '../components/FilmDetailModal'

export default function Explore() {
  const [q, setQ] = useState('')
  const [result, setResult] = useState([])
  const [allFilms, setAllFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedFilm, setSelectedFilm] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Fetch films from API on component mount
  useEffect(() => {
    const fetchFilms = async () => {
      try {
        setLoading(true)
        const apiUrl = import.meta.env.VITE_API_URL
        const response = await fetch(`${apiUrl}/films`)
        
        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`)
        }
        
        const data = await response.json()
        // Transform API response
        const transformedFilms = data.map(film => ({
          id: film.id,
          title: film.title,
          year: film.year,
          genre: film.genre,
          genres: film.genre ? film.genre.split(',').map(g => g.trim()) : [],
          overview: film.synopsis,
          poster: film.poster_url,
          rating: film.rating,
          synopsis: film.synopsis
        }))
        
        setAllFilms(transformedFilms)
        setResult(transformedFilms)
        setError(null)
      } catch (err) {
        console.error('Failed to fetch films:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchFilms()
  }, [])

  // Search function
  function search(keyword) {
    if (!keyword) {
      setResult(allFilms)
      return
    }
    
    const filtered = allFilms.filter(x => 
      x.title.toLowerCase().includes(keyword.toLowerCase()) ||
      x.genres.some(g => g.toLowerCase().includes(keyword.toLowerCase()))
    )
    setResult(filtered)
  }

  const handleSearch = (e) => {
    const keyword = e.target.value
    setQ(keyword)
    search(keyword)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Jelajah</h1>
      <div className="flex items-center gap-2">
        <input 
          value={q} 
          onChange={handleSearch}
          placeholder="Cari judul, genre, aktor…"
          className="w-full sm:w-96 rounded-xl" 
        />
        <button className="px-4 py-2 rounded-xl bg-black text-white">Filter</button>
      </div>

      {loading && <div className="text-center py-8">Memuat film...</div>}
      {error && <div className="text-center py-8 text-red-600">Error: {error}</div>}
      
      {!loading && !error && result.length === 0 && (
        <div className="text-center py-8 text-zinc-600">Tidak ada film ditemukan</div>
      )}

      {!loading && !error && result.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {result.map(film => (
            <div
              key={film.id}
              onClick={() => {
                setSelectedFilm(film)
                setIsModalOpen(true)
              }}
              className="cursor-pointer transform transition hover:scale-105"
            >
              <FilmCard film={film} />
            </div>
          ))}
        </div>
      )}

      {/* Film Detail Modal */}
      <FilmDetailModal
        film={selectedFilm}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedFilm(null)
        }}
      />
    </div>
  )
}