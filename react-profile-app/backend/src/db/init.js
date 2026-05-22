import pool from './connection.js';

const initDatabase = async () => {
  const client = await pool.connect();

  try {
    console.log('🔄 Initializing database...');

    // Create tables
    await client.query(`
      CREATE TABLE IF NOT EXISTS profiles (
        id SERIAL PRIMARY KEY,
        nama VARCHAR(100) NOT NULL,
        pekerjaan VARCHAR(150) NOT NULL,
        tanggal_lahir DATE NOT NULL,
        zodiak VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS films (
        id SERIAL PRIMARY KEY,
        profile_id INTEGER REFERENCES profiles(id) ON DELETE CASCADE,
        judul VARCHAR(200) NOT NULL,
        genre VARCHAR(100),
        tahun INTEGER,
        deskripsi TEXT,
        poster_emoji VARCHAR(10),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Clear existing data
    await client.query('DELETE FROM films');
    await client.query('DELETE FROM profiles');
    await client.query('ALTER SEQUENCE profiles_id_seq RESTART WITH 1');
    await client.query('ALTER SEQUENCE films_id_seq RESTART WITH 1');

    // Insert profile data
    const profileResult = await client.query(`
      INSERT INTO profiles (nama, pekerjaan, tanggal_lahir, zodiak)
      VALUES ($1, $2, $3, $4)
      RETURNING id
    `, [
      'Nama Kamu',
      'Full Stack Developer',
      '2000-05-10',  // Ganti dengan tanggal lahir kamu (format: YYYY-MM-DD)
      'Taurus'
    ]);

    const profileId = profileResult.rows[0].id;

    // Insert film favorites
    const films = [
      {
        judul: 'Fast and Furious',
        genre: 'Action / Thriller',
        tahun: 2001,
        deskripsi: 'Saga balap jalanan legendaris tentang keluarga, kecepatan, dan kesetiaan yang tak tergoyahkan.',
        poster_emoji: '🏎️'
      },
      {
        judul: 'Mr. Robot',
        genre: 'Thriller / Drama',
        tahun: 2015,
        deskripsi: 'Kisah jenius hacker yang berjuang melawan korporasi besar sambil menghadapi realitasnya sendiri.',
        poster_emoji: '💻'
      },
      {
        judul: 'Whoami',
        genre: 'Thriller / Crime',
        tahun: 2014,
        deskripsi: 'Film Jerman tentang hacker muda berbakat yang terjebak dalam permainan berbahaya dengan agen rahasia.',
        poster_emoji: '🕵️'
      }
    ];

    for (const film of films) {
      await client.query(`
        INSERT INTO films (profile_id, judul, genre, tahun, deskripsi, poster_emoji)
        VALUES ($1, $2, $3, $4, $5, $6)
      `, [profileId, film.judul, film.genre, film.tahun, film.deskripsi, film.poster_emoji]);
    }

    console.log('✅ Database initialized successfully!');
    console.log('📋 Tables created: profiles, films');
    console.log('📝 Sample data inserted');

  } catch (error) {
    console.error('❌ Error initializing database:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
};

initDatabase();
