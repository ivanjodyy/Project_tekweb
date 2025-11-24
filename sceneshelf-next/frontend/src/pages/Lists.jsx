import React, { useState } from 'react'

export default function Lists() {
  const [lists, setLists] = useState([
    { id: 1, name: "Nonton Bareng Weekend", description: "Film ringan buat akhir pekan", items: 5, collaborators: 2 },
    { id: 2, name: "Oscars Catch-up", description: "Judul-judul peraih nominasi", items: 8, collaborators: 1 }
  ])
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Daftar Kurasi</h1>
        <button className="px-4 py-2 rounded-xl bg-black text-white">Buat Daftar</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {lists.map(l => (
          <div key={l.id} className="card">
            <div className="font-semibold">{l.name}</div>
            <p className="text-sm text-zinc-600">{l.description}</p>
            <div className="text-sm mt-2">{l.items} film • {l.collaborators} kolaborator</div>
          </div>
        ))}
      </div>
    </div>
  )
}