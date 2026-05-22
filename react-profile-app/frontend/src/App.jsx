// src/App.jsx
import { useState } from 'react';
import HeroSection   from './components/HeroSection.jsx';
import ZodiakSection from './components/ZodiakSection.jsx';
import FilmsSection  from './components/FilmsSection.jsx';
import Footer        from './components/Footer.jsx';
import styles        from './App.module.css';

export default function App() {
  const [tanggalLahir, setTanggalLahir] = useState('');
  const [zodiak, setZodiak]             = useState('');

  return (
    <div className={styles.app}>
      <div className={styles.blobTop}    aria-hidden="true" />
      <div className={styles.blobBottom} aria-hidden="true" />

      <main>
        <HeroSection
          onDateChange={setTanggalLahir}
          onZodiakChange={setZodiak}
        />

        {tanggalLahir && <><div className={styles.divider} /><ZodiakSection tanggalLahir={tanggalLahir} /></>}
        {zodiak       && <><div className={styles.divider} /><FilmsSection  zodiak={zodiak} /></>}
      </main>

      <Footer />
    </div>
  );
}