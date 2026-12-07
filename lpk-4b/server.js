require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Koneksi ke MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🔥 Berhasil terhubung ke MongoDB Atlas!'))
  .catch((err) => console.log('❌ Gagal koneksi ke MongoDB:', err));

// Bikin Skema & Model Mahasiswa
const mahasiswaSchema = new mongoose.Schema({
    nama: { type: String, required: true },
    nim: { type: String, required: true }
});
const Mahasiswa = mongoose.model('Mahasiswa', mahasiswaSchema);

// Route GET: Ambil data dari Database
app.get('/api/mahasiswa', async (req, res) => {
    try {
        const data = await Mahasiswa.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Route POST: Simpan data ke Database
app.post('/api/mahasiswa', async (req, res) => {
    const { nama, nim } = req.body;
    try {
        const mahasiswaBaru = new Mahasiswa({ nama, nim });
        await mahasiswaBaru.save();
        res.status(201).json({ message: "Data berhasil disimpan!", data: mahasiswaBaru });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Jalankan Server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});