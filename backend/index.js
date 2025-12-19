const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Mengizinkan akses dari domain manapun
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API Backend Berhasil Berjalan!');
});

// Endpoint ini yang dipanggil frontend
app.get('/api/db-test', (req, res) => {
  res.json({ 
    message: 'Koneksi Cloud Run Terintegrasi Sukses! ✅', 
    status: 'Running on Google Cloud' 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server jalan di port ${PORT}`));     