import { useState } from 'react';
import { hitungZodiak, ZODIAK_DATA } from '../utils/zodiak.js';
import styles from './ZodiakSection.module.css';

export default function ZodiakSection({ tanggalLahir }) {
  const [visible, setVisible] = useState(false);

  const zodiak     = tanggalLahir ? hitungZodiak(tanggalLahir) : null;
  const zodiakInfo = zodiak ? ZODIAK_DATA[zodiak] : null;

  if (!tanggalLahir) return null;

  return (
    <section className={styles.section}>
      <span className={styles.label}>// ZODIAK</span>
      <h2 className={styles.title}>Cek Zodiak Kamu</h2>
      <p className={styles.desc}>Klik tombol untuk mengetahui zodiak berdasarkan tanggal lahir.</p>

      <div className={styles.card}>
        <p className={styles.hint}>Tanggal lahir sudah diinput — klik untuk cek zodiak</p>
        <button className={styles.btn} onClick={() => setVisible(true)}>
          Cek Zodiak
        </button>
      </div>

      {visible && zodiakInfo && (
        <div className={styles.overlay} onClick={() => setVisible(false)}>
          <div
            className={styles.modal}
            style={{ '--zcolor': zodiakInfo.color }}
            onClick={e => e.stopPropagation()}
          >
            <button className={styles.closeBtn} onClick={() => setVisible(false)}>✕</button>

            <div className={styles.emojiWrap}>
              <span className={styles.modalEmoji}>{zodiakInfo.emoji}</span>
            </div>

            <h3 className={styles.modalTitle}>{zodiak}</h3>

            <div className={styles.grid}>
              <div className={styles.gridItem}>
                <span className={styles.gridLabel}>Elemen</span>
                <span className={styles.gridVal}>{zodiakInfo.element}</span>
              </div>
              <div className={styles.gridItem}>
                <span className={styles.gridLabel}>Planet</span>
                <span className={styles.gridVal}>{zodiakInfo.planet}</span>
              </div>
              <div className={styles.gridItem} style={{ gridColumn: '1 / -1' }}>
                <span className={styles.gridLabel}>Sifat Utama</span>
                <span className={styles.gridVal}>{zodiakInfo.sifat}</span>
              </div>
            </div>

            <button className={styles.dismissBtn} onClick={() => setVisible(false)}>
              Tutup
            </button>
          </div>
        </div>
      )}
    </section>
  );
}