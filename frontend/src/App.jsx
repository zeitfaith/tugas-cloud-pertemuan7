import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("Menghubungkan ke Backend...");

  useEffect(() => {
    // GANTI URL DI BAWAH INI DENGAN URL BACKEND KAMU YANG SUDAH LIVE
    const backendUrl = "https://todo-backend-948960808285.asia-southeast2.run.app/api/db-test";

    fetch(backendUrl)
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => setMessage("Gagal konek ke backend di Cloud Run ❌"));
  }, []);

  return (
    <div className="App">
      <header className="App-header" style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Tugas Komputasi Awan (Pertemuan 7)</h1>
        <h2>Application Services and Containers</h2>
        
        <div className="card" style={{ border: '2px solid #ccc', padding: '20px', borderRadius: '15px' }}>
          <h3>Status Koneksi:</h3>
          <p style={{ fontSize: '1.5rem', color: '#646cff' }}>
            <strong>{message}</strong>
          </p>
        </div>

        <p className="read-the-docs">
          Dideploy ke Google Cloud Platform menggunakan Cloud Run
        </p>
      </header>
    </div>
  )
}

export default App