// src/components/FilmsSection.jsx
import styles from './FilmsSection.module.css';

// Film rekomendasi per zodiak
const FILMS_BY_ZODIAK = {
  Aries: [
    { judul: 'Mad Max: Fury Road', genre: 'Action', tahun: 2015, deskripsi: 'Aksi tanpa henti di padang gurun post-apokaliptik, cocok untuk jiwa pemberani dan penuh energi.', poster: 'https://m.media-amazon.com/images/M/MV5BN2EwM2I5OWMtMGQyMi00Zjg1LWJkNTctZTdjYTA4OGUwZjMyXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
    { judul: 'John Wick', genre: 'Action', tahun: 2014, deskripsi: 'Mantan pembunuh bayaran yang tak terhentikan membalas dendam dengan penuh determinasi.', poster: 'https://m.media-amazon.com/images/M/MV5BMTU2NjA1ODgzMF5BMl5BanBnXkFtZTgwMTM2MTI4MjE@._V1_SX300.jpg' },
    { judul: 'Gladiator', genre: 'Drama', tahun: 2000, deskripsi: 'Pejuang tangguh yang bangkit dari keterpurukan untuk merebut kembali kehormatan dan keadilan.', poster: 'https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg' },
  ],
  Taurus: [
    { judul: 'The Godfather', genre: 'Crime', tahun: 1972, deskripsi: 'Kisah keluarga mafia yang penuh loyalitas, kekuasaan, dan pengorbanan yang tak terlupakan.', poster: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg' },
    { judul: 'Forrest Gump', genre: 'Drama', tahun: 1994, deskripsi: 'Perjalanan hidup seorang pria sederhana yang sabar dan setia melewati berbagai peristiwa bersejarah.', poster: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg' },
    { judul: 'The Dark Knight', genre: 'Action', tahun: 2008, deskripsi: 'Batman menghadapi Joker dalam pertarungan epik antara keteraturan dan kekacauan di Gotham City.', poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg' },
  ],
  Gemini: [
    { judul: 'Inception', genre: 'Sci-Fi', tahun: 2010, deskripsi: 'Pencuri yang masuk ke alam mimpi untuk menanamkan ide — penuh lapisan realita yang membingungkan.', poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg' },
    { judul: 'The Social Network', genre: 'Drama', tahun: 2010, deskripsi: 'Kisah jenius muda ambisius membangun Facebook sambil menghadapi pengkhianatan dan persaingan.', poster: 'https://m.media-amazon.com/images/M/MV5BOGUyZDUxZjEtMmIzMC00MzlmLTg4MGItZWJmMzBhZjE4NiVhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
    { judul: 'Knives Out', genre: 'Mystery', tahun: 2019, deskripsi: 'Misteri pembunuhan penuh tipu daya dan kejutan yang terus membalik ekspektasi hingga akhir.', poster: 'https://m.media-amazon.com/images/M/MV5BMGYzMjgzMzgtZGNjNS00YzZjLWIyNTgtNWZmOGViNGZmNDA2XkEyXkFqcGdeQXVyNjU1NzU3MzE@._V1_SX300.jpg' },
  ],
  Cancer: [
    { judul: 'Interstellar', genre: 'Sci-Fi', tahun: 2014, deskripsi: 'Seorang ayah meninggalkan bumi demi menyelamatkan umat manusia — kisah cinta melampaui ruang dan waktu.', poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
    { judul: 'Coco', genre: 'Animation', tahun: 2017, deskripsi: 'Bocah yang masuk ke dunia orang mati untuk menemukan leluhurnya — tentang keluarga dan kenangan.', poster: 'https://m.media-amazon.com/images/M/MV5BYjQ5NjM0Y2YtNjZkNC00ZDhkLWJjMWItN2QyNzFkMDE3ZjAxXkEyXkFqcGdeQXVyODIxMzk5NjA@._V1_SX300.jpg' },
    { judul: 'Good Will Hunting', genre: 'Drama', tahun: 1997, deskripsi: 'Pemuda jenius yang berjuang dengan luka masa lalu menemukan jalan pulang lewat terapi dan persahabatan.', poster: 'https://m.media-amazon.com/images/M/MV5BOTI0MzcxMTYtZDVkMy00NjY1LTgyMTYtZmUxN2M3NmQ1NWEwXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg' },
  ],
  Leo: [
    { judul: 'The Wolf of Wall Street', genre: 'Drama', tahun: 2013, deskripsi: 'Kisah nyata broker saham karismatik yang hidup berlebihan dan tak kenal batas.', poster: 'https://m.media-amazon.com/images/M/MV5BMjIxMjgxNTk0MF5BMl5BanBnXkFtZTgwNjIyOTg2MDE@._V1_SX300.jpg' },
    { judul: 'Black Panther', genre: 'Action', tahun: 2018, deskripsi: 'Raja Wakanda yang heroik mempertahankan tahta dan negaranya dari ancaman dalam dan luar.', poster: 'https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_SX300.jpg' },
    { judul: 'Bohemian Rhapsody', genre: 'Biography', tahun: 2018, deskripsi: 'Biografi Freddie Mercury, frontman Queen yang memukau dunia dengan karisma dan bakatnya.', poster: 'https://m.media-amazon.com/images/M/MV5BN2U5MTMwMTYtNDkwNy00MDQ2LWIzN2MtZTZlNGIzZmQzMjIwXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
  ],
  Virgo: [
    { judul: 'Whiplash', genre: 'Drama', tahun: 2014, deskripsi: 'Drummer muda obsesif mengejar kesempurnaan di bawah bimbingan instruktur yang brutal dan tanpa ampun.', poster: 'https://m.media-amazon.com/images/M/MV5BOTA5NDZlZGUtMjAxOS00YTRkLTkwYmMtNGU2NjU2YWI3NzUyXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
    { judul: 'Parasite', genre: 'Thriller', tahun: 2019, deskripsi: 'Film Korea pemenang Oscar tentang dua keluarga beda kelas yang terjalin dalam rencana penuh detail.', poster: 'https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY0LWE2ZTgtOTdjNTRjNDViZWM1XkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg' },
    { judul: 'A Beautiful Mind', genre: 'Drama', tahun: 2001, deskripsi: 'Kisah nyata matematikawan jenius John Nash yang berjuang melawan penyakit mentalnya.', poster: 'https://m.media-amazon.com/images/M/MV5BMzcwYWFkYzktZjAzOS00OTdiLWI4ZmQtMWU5ZTVkOGZkM2MwXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg' },
  ],
  Libra: [
    { judul: 'La La Land', genre: 'Romance', tahun: 2016, deskripsi: 'Kisah cinta antara pianis dan aktris di Los Angeles yang memilih impian atau cinta.', poster: 'https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_SX300.jpg' },
    { judul: 'The Grand Budapest Hotel', genre: 'Comedy', tahun: 2014, deskripsi: 'Petualangan seorang concierge hotel eksentrik penuh estetika, humor, dan kejutan tak terduga.', poster: 'https://m.media-amazon.com/images/M/MV5BMzM5NjUxOTEyMl5BMl5BanBnXkFtZTgwNjEyMDM0MDE@._V1_SX300.jpg' },
    { judul: 'Amélie', genre: 'Romance', tahun: 2001, deskripsi: 'Gadis Paris yang pemalu diam-diam mengubah kehidupan orang-orang di sekitarnya dengan cara unik.', poster: 'https://m.media-amazon.com/images/M/MV5BNDg4NjM1YjMtYmNhZC00MjM0LWFiZmYtNGY1YjA3MzZmODc5XkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg' },
  ],
  Scorpio: [
    { judul: 'Gone Girl', genre: 'Thriller', tahun: 2014, deskripsi: 'Misteri gelap tentang pernikahan, manipulasi, dan obsesi yang membuatmu tidak bisa berhenti menonton.', poster: 'https://m.media-amazon.com/images/M/MV5BMTk0MDQ3MzAzOV5BMl5BanBnXkFtZTgwNzU1NzE3MjE@._V1_SX300.jpg' },
    { judul: 'Black Swan', genre: 'Thriller', tahun: 2010, deskripsi: 'Penari balet terobsesi dengan kesempurnaan hingga batas antara realita dan ilusi semakin kabur.', poster: 'https://m.media-amazon.com/images/M/MV5BNzY2NzI4OTE5MF5BMl5BanBnXkFtZTcwMjMyNDY4Mw@@._V1_SX300.jpg' },
    { judul: 'Se7en', genre: 'Crime', tahun: 1995, deskripsi: 'Dua detektif memburu pembunuh berantai yang menggunakan tujuh dosa mematikan sebagai motifnya.', poster: 'https://m.media-amazon.com/images/M/MV5BOTUwODM5MTctZjczMy00OTk4LTg3NWUtNmVhMTAzNTNjYjcyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg' },
  ],
  Sagittarius: [
    { judul: 'Into the Wild', genre: 'Adventure', tahun: 2007, deskripsi: 'Pemuda meninggalkan segalanya untuk menjelajahi alam liar Alaska demi mencari kebebasan sejati.', poster: 'https://m.media-amazon.com/images/M/MV5BMTAwNDQ4MzQxMTReQTJeQVRoZXB0aG9tZS5qcGc@._V1_SX300.jpg' },
    { judul: 'The Secret Life of Walter Mitty', genre: 'Adventure', tahun: 2013, deskripsi: 'Pria pemimpi memberanikan diri keluar dari zona nyaman untuk menjalani petualangan nyata.', poster: 'https://m.media-amazon.com/images/M/MV5BODYwNDYxNDk5Nl5BMl5BanBnXkFtZTgwOTAwMTk2MDE@._V1_SX300.jpg' },
    { judul: 'The Truman Show', genre: 'Drama', tahun: 1998, deskripsi: 'Seorang pria menyadari seluruh hidupnya adalah reality show — perjuangan menemukan kebebasan.', poster: 'https://m.media-amazon.com/images/M/MV5BMDIzODcyY2EtMmY2MC00ZWVlLTgwMzAtMjQwOWUyNmJiNTNiXkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg' },
  ],
  Capricorn: [
    { judul: 'The Pursuit of Happyness', genre: 'Drama', tahun: 2006, deskripsi: 'Kisah nyata seorang ayah yang berjuang keras dari nol untuk memberikan kehidupan lebih baik bagi anaknya.', poster: 'https://m.media-amazon.com/images/M/MV5BMTQ5NjQ0NDI3NF5BMl5BanBnXkFtZTcwNDI0MjEzMw@@._V1_SX300.jpg' },
    { judul: 'Moneyball', genre: 'Drama', tahun: 2011, deskripsi: 'Manajer baseball merevolusi olahraga dengan pendekatan analitis dan keberanian melawan sistem lama.', poster: 'https://m.media-amazon.com/images/M/MV5BMjAxOTU3Mzc1M15BMl5BanBnXkFtZTcwMzk1ODUzNg@@._V1_SX300.jpg' },
    { judul: 'The Imitation Game', genre: 'Biography', tahun: 2014, deskripsi: 'Alan Turing memecahkan kode Nazi Enigma — kisah jenius yang mengubah sejarah dunia.', poster: 'https://m.media-amazon.com/images/M/MV5BOTgwMzFiMWYtZDhlNS00ODNkLWJiODAtZDVmMDg3OWNiOTIzXkEyXkFqcGdeQXVyNzEzOTYxNTQ@._V1_SX300.jpg' },
  ],
  Aquarius: [
    { judul: 'The Matrix', genre: 'Sci-Fi', tahun: 1999, deskripsi: 'Seorang hacker menyadari dunia adalah simulasi dan bergabung dengan pemberontakan melawan mesin.', poster: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVlLTM5YTctZjZiM2ZkNjk4ZDFkXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg' },
    { judul: 'Her', genre: 'Sci-Fi', tahun: 2013, deskripsi: 'Di masa depan seorang pria jatuh cinta pada AI — eksplorasi mendalam tentang koneksi dan kesendirian.', poster: 'https://m.media-amazon.com/images/M/MV5BMjA1Nzk0OTM2OF5BMl5BanBnXkFtZTgwNjU2NjEwMDE@._V1_SX300.jpg' },
    { judul: 'Ex Machina', genre: 'Sci-Fi', tahun: 2014, deskripsi: 'Programmer muda diundang menguji kecerdasan buatan humanoid yang menyimpan rahasia menakutkan.', poster: 'https://m.media-amazon.com/images/M/MV5BMTUxNzc0OTIxMV5BMl5BanBnXkFtZTgwNDI3NzU2NDE@._V1_SX300.jpg' },
  ],
  Pisces: [
    { judul: 'Eternal Sunshine of the Spotless Mind', genre: 'Romance', tahun: 2004, deskripsi: 'Pasangan yang menghapus kenangan satu sama lain — film paling puitis tentang cinta dan kehilangan.', poster: 'https://m.media-amazon.com/images/M/MV5BMTY4NzcwODg3Nl5BMl5BanBnXkFtZTcwNTEwOTMyMw@@._V1_SX300.jpg' },
    { judul: 'Big Fish', genre: 'Fantasy', tahun: 2003, deskripsi: 'Seorang putra mencoba memahami ayahnya melalui kisah-kisah fantasi yang ternyata menyimpan kebenaran.', poster: 'https://m.media-amazon.com/images/M/MV5BNjA4NDgzOWItODYzNi00MDNkLTg5ZTQtMGU1YjZjYzE4ZjViXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg' },
    { judul: 'Spirited Away', genre: 'Animation', tahun: 2001, deskripsi: 'Gadis kecil tersesat di dunia roh Jepang yang ajaib dan harus bekerja keras untuk menyelamatkan orang tuanya.', poster: 'https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWdjLWJhZGEtZTY5Y2RiZDE0NzBlXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
  ],
};

const COLORS = ['#00ff88', '#00d4ff', '#ffb800'];

export default function FilmsSection({ zodiak }) {
  if (!zodiak) return null;

  const films = FILMS_BY_ZODIAK[zodiak] || [];

  return (
    <section className={styles.section}>
      <span className={styles.label}>// FILM FAVORIT</span>
      <h2 className={styles.title}>Film untuk {zodiak}</h2>
      <p className={styles.sub}>
        Rekomendasi film yang cocok dengan kepribadian zodiak kamu
      </p>

      <div className={styles.list}>
        {films.map((film, i) => (
          <div key={i} className={styles.item} style={{ '--c': COLORS[i] }}>
            <div className={styles.posterWrap}>
              <img
                src={film.poster}
                alt={film.judul}
                className={styles.poster}
                loading="lazy"
                onError={e => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className={styles.posterFallback} style={{ display: 'none' }}>
                {film.judul.charAt(0)}
              </div>
              <div className={styles.rank}>{String(i + 1).padStart(2, '0')}</div>
            </div>
            <div className={styles.body}>
              <div className={styles.top}>
                <h3 className={styles.judul}>{film.judul}</h3>
                <div className={styles.tags}>
                  <span className={styles.genre}>{film.genre}</span>
                  <span className={styles.tahun}>{film.tahun}</span>
                </div>
              </div>
              <p className={styles.desc}>{film.deskripsi}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}