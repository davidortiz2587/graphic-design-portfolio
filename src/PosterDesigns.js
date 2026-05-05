import React, { useState, useEffect, useCallback } from 'react';

const POSTERS = [
  { id: 'poster1',  src: 'angelolsendesign.jpg',       alt: 'Angel Olsen' },
  { id: 'poster2',  src: 'thestrokesposter.png',        alt: 'The Strokes' },
  { id: 'poster3',  src: 'jojiposter.jpg',              alt: 'Joji' },
  { id: 'poster4',  src: 'brianposter.jpg',             alt: 'Brian' },
  { id: 'poster5',  src: 'superdragdesign.jpg',         alt: 'Superdrag' },
  { id: 'poster6',  src: 'ballads1poster.jpg',          alt: 'Ballads 1' },
  { id: 'poster7',  src: 'modernbaseballposter.jpg',    alt: 'Modern Baseball' },
  { id: 'poster8',  src: 'blurvsoasisposter.jpg',       alt: 'Blur vs Oasis' },
  { id: 'poster9',  src: 'quasimotodunk.jpg',           alt: 'Quasimoto Dunk' },
  { id: 'poster10', src: 'deftonesposter.jpg',          alt: 'Deftones' },
  { id: 'poster11', src: 'dijonposter.jpg',             alt: 'Dijon' },
  { id: 'poster12', src: 'mitskiposter.png',            alt: 'Mitski' },
  { id: 'poster13', src: 'new balance design.jpg',      alt: 'New Balance' },
  { id: 'poster14', src: 'monkeyposter.jpg',            alt: 'Monkey' },
  { id: 'poster15', src: 'campposter.jpg',              alt: 'Camp' },
  { id: 'poster16', src: 'radioheadposter.jpg',         alt: 'Radiohead' },
  { id: 'poster17', src: 'smashingpumpkinsposter.jpg',  alt: 'Smashing Pumpkins' },
  { id: 'poster18', src: 'vincestaplesposter.png',      alt: 'Vince Staples' },
  { id: 'poster19', src: 'weezerposter.jpg',            alt: 'Weezer' },
  { id: 'poster20', src: 'csh-swiss-poster.png',        alt: 'CSH Swiss' },
  { id: 'poster21', src: 'giannoposter.jpg',            alt: 'Gianno' },
  { id: 'poster23', src: 'culdesac.jpg',                alt: 'Culdesac' },
  { id: 'poster22', src: 'tylerposter (1).jpg',         alt: 'Tyler' }
];

export default function PosterDesigns() {
  const [modalSrc, setModalSrc] = useState(null);
  const [modalAlt, setModalAlt] = useState('');

  const openModal = (src, alt) => {
    setModalSrc(src);
    setModalAlt(alt);
  };

  const closeModal = useCallback(() => {
    setModalSrc(null);
    setModalAlt('');
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    if (modalSrc) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalSrc, closeModal]);

  return (
    <div className="about-content">
      <div className="about-header">
        <h1 className="about-title">Poster Designs</h1>
        <div className="title-underline"></div>
      </div>

      <p className="intro-text" style={{ marginBottom: '2.5rem' }}>
        A collection of concert posters and graphic design work. Click any poster to view it in full size.
      </p>

      <div className="poster-grid">
        {POSTERS.map((p) => (
          <div
            key={p.id}
            className="poster-item"
            onClick={() => openModal(`${process.env.PUBLIC_URL}/${p.src}`, p.alt)}
          >
            <img
              src={`${process.env.PUBLIC_URL}/${p.src}`}
              alt={p.alt}
              className="poster-thumb"
            />
          </div>
        ))}
      </div>

      {modalSrc && (
        <div className="poster-modal-backdrop" onClick={closeModal}>
          <div className="poster-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="poster-modal-close" onClick={closeModal} aria-label="Close">
              &times;
            </button>
            <img src={modalSrc} alt={modalAlt} className="poster-modal-img" />
          </div>
        </div>
      )}
    </div>
  );
}