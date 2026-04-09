import { useState, useEffect } from 'react'
import axios from 'axios'
import './index.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

function App() {
  const [mahasiswa, setMahasiswa] = useState([])
  const [form, setForm] = useState({ nama: '', nim: '', email: '' })
  const [loading, setLoading] = useState(false)

  const fetchMahasiswa = async () => {
    try {
      const res = await axios.get(`${API_URL}/mahasiswa`)
      setMahasiswa(res.data || [])
    } catch (err) {
      console.error("Gagal mengambil data", err)
    }
  }

  useEffect(() => {
    fetchMahasiswa()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post(`${API_URL}/mahasiswa`, form)
      setForm({ nama: '', nim: '', email: '' })
      fetchMahasiswa()
    } catch (err) {
      console.error("Gagal menambah data", err)
      alert("Terjadi kesalahan saat menambah data")
    }
    setLoading(false)
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/mahasiswa/${id}`)
      fetchMahasiswa()
    } catch (err) {
      console.error("Gagal menghapus data", err)
    }
  }

  return (
    <div className="app-container">
      <header className="hero">
        <h1>Portal Data Mahasiswa</h1>
        <p>Tugas Pemrograman Web Fullstack (Vite + Web Go + Postgres)</p>
      </header>
      
      <main className="content">
        <section className="form-section card glass">
          <h2>Pendaftaran Mahasiswa Baru</h2>
          <form onSubmit={handleSubmit} className="mahasiswa-form">
            <div className="input-group">
              <input 
                type="text" 
                placeholder="NIM (Nomor Induk Mahasiswa)" 
                value={form.nim}
                onChange={e => setForm({...form, nim: e.target.value})}
                required 
              />
            </div>
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Nama Lengkap" 
                value={form.nama}
                onChange={e => setForm({...form, nama: e.target.value})}
                required 
              />
            </div>
            <div className="input-group">
              <input 
                type="email" 
                placeholder="Alamat Email" 
                value={form.email}
                onChange={e => setForm({...form, email: e.target.value})}
                required 
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Menyimpan...' : 'Simpan Data'}
            </button>
          </form>
        </section>

        <section className="table-section">
          <h2>Daftar Mahasiswa Terdaftar</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>NIM</th>
                  <th>Nama</th>
                  <th>Email</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {mahasiswa.map((m) => (
                  <tr key={m.id}>
                    <td><span className="badge">{m.nim}</span></td>
                    <td className="fw-bold">{m.nama}</td>
                    <td>{m.email}</td>
                    <td>
                      <button className="btn-danger" onClick={() => handleDelete(m.id)}>
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
                {mahasiswa.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center empty-state">
                      Belum ada data mahasiswa yang tersimpan di database.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
