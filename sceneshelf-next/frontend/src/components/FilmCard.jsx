import React from 'react'

export default function FilmCard({ film }) {
  return (
    <div className="card flex gap-4">
      <img src={film.poster} alt={film.title} className="w-24 h-36 object-cover rounded-xl" />
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{film.title}</h3>
        <p className="text-sm text-zinc-600 line-clamp-2">{film.overview}</p>
        <div className="mt-2 flex items-center gap-3 text-sm">
          <span className="badge">⭐ {film.rating}</span>
          <span className="text-zinc-500">{film.year}</span>
        </div>
      </div>
    </div>
  )
}