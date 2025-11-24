import React, { useState, useEffect } from 'react'
import FilmCard from '../components/FilmCard'
import FilmDetailModal from '../components/FilmDetailModal'

export default function Home() {
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedFilm, setSelectedFilm] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const fetchFilms = async () => {
      try {
        setLoading(true)
        const apiUrl = import.meta.env.VITE_API_URL
        console.log('API URL from env:', apiUrl)
        console.log('Fetching from:', `${apiUrl}/films`)
        const response = await fetch(`${apiUrl}/films`)
        
        console.log('Response status:', response.status)
        console.log('Response OK:', response.ok)
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const responseData = await response.json()
        console.log('Fetched data:', responseData)
        
        // API returns array directly, not wrapped in data property
        const data = Array.isArray(responseData) ? responseData : responseData.data || []
        
        const transformedFilms = data.map(film => ({
          id: film.id,
          title: film.title,
          overview: film.synopsis,
          poster: film.poster_url,
          rating: film.rating,
          year: film.year
        }))
        
        setFilms(transformedFilms)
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

  return (
    <div className="space-y-6">
      <div className="rounded-2xl p-6 bg-gradient-to-r from-sky-100 to-fuchsia-100">
        <h1 className="text-2xl font-bold">Sedang Tren</h1>
        <p className="text-sm text-zinc-600">Film paling ramai diperbincangkan minggu ini</p>
      </div>
      
      {loading && <div className="text-center py-8">Memuat film...</div>}
      {error && <div className="text-center py-8 text-red-600">Error: {error}</div>}
      
      {!loading && !error && films.length === 0 && (
        <div className="text-center py-8 text-zinc-600">Tidak ada film ditemukan</div>
      )}
      
      {!loading && !error && films.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {films.map(movie => (
            <div
              key={movie.id}
              onClick={() => {
                setSelectedFilm(movie)
                setIsModalOpen(true)
              }}
              className="cursor-pointer transform transition hover:scale-105"
            >
              <FilmCard film={movie} />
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