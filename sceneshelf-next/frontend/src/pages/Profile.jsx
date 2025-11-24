import React from 'react'

export default function Profile() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Profil</h1>
      <div className="card">
        <div className="font-semibold">Akun demo</div>
        <p className="text-sm text-zinc-600">Halaman ini nantinya terhubung ke Laravel API (auth, ulasan, watchlist, daftar kolaboratif).</p>
      </div>
    </div>
  )
}