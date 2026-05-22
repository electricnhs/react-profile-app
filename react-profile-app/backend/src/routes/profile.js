import express from 'express';
import pool from '../db/connection.js';

const router = express.Router();

// GET /api/profile — ambil data profil + film
router.get('/', async (req, res) => {
  try {
    const profileResult = await pool.query(`
      SELECT
        p.id,
        p.nama,
        p.pekerjaan,
        TO_CHAR(p.tanggal_lahir, 'DD Month YYYY') AS tanggal_lahir_formatted,
        p.tanggal_lahir,
        p.zodiak,
        p.created_at,
        JSON_AGG(
          JSON_BUILD_OBJECT(
            'id', f.id,
            'judul', f.judul,
            'genre', f.genre,
            'tahun', f.tahun,
            'deskripsi', f.deskripsi,
            'poster_emoji', f.poster_emoji
          ) ORDER BY f.id
        ) AS films
      FROM profiles p
      LEFT JOIN films f ON f.profile_id = p.id
      GROUP BY p.id
      ORDER BY p.id
      LIMIT 1
    `);

    if (profileResult.rows.length === 0) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json({ success: true, data: profileResult.rows[0] });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/profile/zodiak — cek zodiak berdasarkan tanggal lahir
router.get('/zodiak', async (req, res) => {
  try {
    const profileResult = await pool.query(`
      SELECT tanggal_lahir, zodiak FROM profiles LIMIT 1
    `);

    if (profileResult.rows.length === 0) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const { tanggal_lahir, zodiak } = profileResult.rows[0];
    const date = new Date(tanggal_lahir);
    const month = date.getMonth() + 1;
    const day = date.getDate();

    // Hitung zodiak dari tanggal lahir
    const calculatedZodiak = getZodiak(month, day);

    const zodiakInfo = getZodiakInfo(calculatedZodiak);

    res.json({
      success: true,
      data: {
        tanggal_lahir,
        zodiak_db: zodiak,
        zodiak_calculated: calculatedZodiak,
        ...zodiakInfo
      }
    });
  } catch (error) {
    console.error('Error fetching zodiak:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Helper: hitung zodiak
function getZodiak(month, day) {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  return 'Pisces';
}

// Helper: info zodiak
function getZodiakInfo(zodiak) {
  const info = {
    Aries:       { emoji: '♈', element: 'Api 🔥', sifat: 'Berani, Energetik, Impulsif', warna: '#FF4444' },
    Taurus:      { emoji: '♉', element: 'Tanah 🌍', sifat: 'Sabar, Setia, Keras Kepala', warna: '#4CAF50' },
    Gemini:      { emoji: '♊', element: 'Udara 💨', sifat: 'Cerdas, Adaptif, Penasaran', warna: '#FFD700' },
    Cancer:      { emoji: '♋', element: 'Air 💧', sifat: 'Emosional, Peduli, Intuitif', warna: '#64B5F6' },
    Leo:         { emoji: '♌', element: 'Api 🔥', sifat: 'Karismatik, Percaya Diri, Murah Hati', warna: '#FF9800' },
    Virgo:       { emoji: '♍', element: 'Tanah 🌍', sifat: 'Analitis, Perfeksionis, Praktis', warna: '#8BC34A' },
    Libra:       { emoji: '♎', element: 'Udara 💨', sifat: 'Diplomatik, Adil, Sosial', warna: '#E91E63' },
    Scorpio:     { emoji: '♏', element: 'Air 💧', sifat: 'Misterius, Intens, Determinasi', warna: '#9C27B0' },
    Sagittarius: { emoji: '♐', element: 'Api 🔥', sifat: 'Petualang, Optimis, Bebas', warna: '#FF5722' },
    Capricorn:   { emoji: '♑', element: 'Tanah 🌍', sifat: 'Ambisius, Disiplin, Bertanggung Jawab', warna: '#607D8B' },
    Aquarius:    { emoji: '♒', element: 'Udara 💨', sifat: 'Inovatif, Humanis, Independen', warna: '#00BCD4' },
    Pisces:      { emoji: '♓', element: 'Air 💧', sifat: 'Kreatif, Empatik, Imajinatif', warna: '#3F51B5' },
  };
  return info[zodiak] || { emoji: '⭐', element: 'Unknown', sifat: 'Misterius', warna: '#888' };
}

export default router;
