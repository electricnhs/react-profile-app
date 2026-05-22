// src/utils/zodiak.js
// Utility: hitung zodiak dari tanggal lahir (client-side fallback)

export function hitungZodiak(tanggalLahir) {
  const date   = new Date(tanggalLahir);
  const month  = date.getMonth() + 1;
  const day    = date.getDate();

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

export const ZODIAK_DATA = {
  Aries:       { emoji: '♈', element: 'Api', planet: 'Mars',    sifat: 'Berani, Energetik, Impulsif', color: '#ff4444' },
  Taurus:      { emoji: '♉', element: 'Tanah', planet: 'Venus',  sifat: 'Sabar, Setia, Keras Kepala',  color: '#4caf50' },
  Gemini:      { emoji: '♊', element: 'Udara', planet: 'Merkurius', sifat: 'Cerdas, Adaptif, Penasaran', color: '#ffd700' },
  Cancer:      { emoji: '♋', element: 'Air',  planet: 'Bulan',  sifat: 'Emosional, Peduli, Intuitif', color: '#64b5f6' },
  Leo:         { emoji: '♌', element: 'Api',  planet: 'Matahari', sifat: 'Karismatik, Percaya Diri, Dermawan', color: '#ff9800' },
  Virgo:       { emoji: '♍', element: 'Tanah', planet: 'Merkurius', sifat: 'Analitis, Perfeksionis, Praktis', color: '#8bc34a' },
  Libra:       { emoji: '♎', element: 'Udara', planet: 'Venus',  sifat: 'Diplomatik, Adil, Sosial',    color: '#e91e63' },
  Scorpio:     { emoji: '♏', element: 'Air',  planet: 'Pluto',  sifat: 'Misterius, Intens, Determinasi', color: '#9c27b0' },
  Sagittarius: { emoji: '♐', element: 'Api',  planet: 'Jupiter', sifat: 'Petualang, Optimis, Bebas',   color: '#ff5722' },
  Capricorn:   { emoji: '♑', element: 'Tanah', planet: 'Saturnus', sifat: 'Ambisius, Disiplin, Bertanggung Jawab', color: '#607d8b' },
  Aquarius:    { emoji: '♒', element: 'Udara', planet: 'Uranus', sifat: 'Inovatif, Humanis, Independen', color: '#00bcd4' },
  Pisces:      { emoji: '♓', element: 'Air',  planet: 'Neptunus', sifat: 'Kreatif, Empatik, Imajinatif', color: '#3f51b5' },
};
