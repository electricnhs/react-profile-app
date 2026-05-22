// src/components/HeroSection.jsx
import { useState } from 'react';
import { hitungZodiak, ZODIAK_DATA } from '../utils/zodiak.js';
import styles from './HeroSection.module.css';

export default function HeroSection({ onDateChange, onZodiakChange }) {
  const [nama, setNama]           = useState('');
  const [tglLahir, setTglLahir]   = useState('');
  const [submitted, setSubmitted] = useState(false);

  const zodiak     = tglLahir ? hitungZodiak(tglLahir) : null;
  const zodiakInfo = zodiak ? ZODIAK_DATA[zodiak] : null;

  const formatTanggal = (val) => {
    if (!val) return '';
    const d = new Date(val);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nama.trim() && tglLahir) {
      setSubmitted(true);
      if (onDateChange)   onDateChange(tglLahir);
      if (onZodiakChange) onZodiakChange(hitungZodiak(tglLahir));
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setNama('');
    setTglLahir('');
    if (onDateChange)   onDateChange('');
    if (onZodiakChange) onZodiakChange('');
  };

  if (submitted) {
    return (
      <section className={styles.hero}>
        <div className={styles.result}>
          <div className={styles.avatar}>
            {nama.charAt(0).toUpperCase()}
          </div>
          <h1 className={styles.name}>{nama}</h1>
          <p className={styles.job}>Full Stack Developer</p>
          <div className={styles.metaRow}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Tanggal Lahir</span>
              <span className={styles.metaValue}>{formatTanggal(tglLahir)}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Zodiak</span>
              <span className={styles.metaValue}>{zodiakInfo?.emoji} {zodiak}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Elemen</span>
              <span className={styles.metaValue}>{zodiakInfo?.element}</span>
            </div>
          </div>
          <button className={styles.resetBtn} onClick={handleReset}>
            Ubah Data
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.hero}>
      <div className={styles.formWrap}>

        <div className={styles.topText}>
          <p className={styles.eyebrow}>Selamat Datang</p>
          <h1 className={styles.heading}>Siapa kamu?</h1>
          <p className={styles.sub}>Isi data di bawah untuk melihat profil dan zodiak kamu</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="nama">
              <span className={styles.labelIcon}>✦</span> Nama Lengkap
            </label>
            <input
              id="nama"
              type="text"
              placeholder="Masukkan nama kamu"
              value={nama}
              onChange={e => setNama(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="tgl">
              <span className={styles.labelIcon}>✦</span> Tanggal Lahir
            </label>
            <input
              id="tgl"
              type="date"
              value={tglLahir}
              onChange={e => setTglLahir(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Lihat Profil →
          </button>
        </form>

      </div>
    </section>
  );
}