const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Data dummy (simulasi database)
let mahasiswa = [
    { id: 1, nama: "Dhika Aditya Darmawan", nim: "240511178" },
    { id: 2, nama: "Budi Santoso", nim: "240511179" }
];

// Route GET: Ambil semua data
app.get('/api/mahasiswa', (req, res) => {
    res.json(mahasiswa);
});

// Route POST: Tambah data baru
app.post('/api/mahasiswa', (req, res) => {
    const { nama, nim } = req.body;
    const idBaru = mahasiswa.length + 1;
    const dataBaru = { id: idBaru, nama, nim };
    mahasiswa.push(dataBaru);
    res.status(201).json({ message: "Data berhasil ditambahkan", data: dataBaru });
});

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});