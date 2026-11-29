const express = require('express');
const router = express.Router();

const daftarAnggota = [
  { nim: '42530060', nama: 'Sharon Rebecca Wijaya', divisi: 'Mahasiswa C' },
  { nim: '42530063', nama: 'Rachel Sydney Tauran', divisi: 'Mahasiswa A' },
  { nim: '42530017', nama: 'Zebaoth Havy', divisi: 'Mahasiswa A' },
  { nim: '42530016', nama: 'Angelina Sastra Guna', divisi: 'Mahasiswa B' }
];

router.get('/', (req, res) => {
  res.json({ modul: 'Direktori Anggota', total: daftarAnggota.length, data: daftarAnggota });
});

module.exports = router;