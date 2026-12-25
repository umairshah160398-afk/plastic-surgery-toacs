import React, { useState } from 'react';
import { Eye, EyeOff, Maximize2, ArrowRight, Image as ImageIcon } from 'lucide-react';
import ImageLightbox from '../components/ImageLightbox.jsx';

export default function ImageGalleryPage({ stations = [], onOpenStation }) {
  const [quizMode, setQuizMode] = useState(false);
  const [revealed, setRevealed] = useState({});
  const [lightboxMedia, setLightboxMedia] = useState(null);

  const items = [];
  stations.forEach((s) => {
    (s.media || []).filter((m) => m.media_type === 'image').forEach((m) => {
      items.push({ station: s, media: m });
    });
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Image-Based TOACS Gallery</h1>
          <p>{items.length} illustrative surgical diagrams &amp; uploaded clinical photographs. Enable Blind Quiz Mode to practise spot diagnosis.</p>
        </div>
        <button className={`btn ${quizMode ? 'btn-primary' : 'btn-secondary'}`} onClick={() => { setQuizMode((q) => !q); setRevealed({}); }}>
          {quizMode ? <EyeOff size={15} /> : <Eye size={15} />}
          {quizMode ? 'Blind Quiz Mode: ON' : 'Enable Blind Quiz Mode'}
        </button>
      </div>

      {items.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 40 }}>
          <ImageIcon size={32} className="muted" />
          <p className="muted">No image-based stations found.</p>
        </div>
      ) : (
        <div className="grid-cards">
          {items.map(({ station, media }) => {
            const hide = quizMode && !revealed[media.id];
            return (
              <div key={media.id} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative', cursor: 'pointer', background: '#F9FAFC' }} onClick={() => setLightboxMedia({ ...media, hideCaption: hide })}>
                  <img src={media.url || media.file_path} alt={hide ? 'Spot diagnosis visual' : media.title} style={{ width: '100%', height: 220, objectFit: 'contain', display: 'block' }} />
                  <span style={{ position: 'absolute', right: 8, bottom: 8, background: 'rgba(15,23,42,0.72)', color: '#fff', borderRadius: 6, padding: '3px 7px', fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Maximize2 size={11} /> Zoom
                  </span>
                </div>
                <div style={{ padding: 15, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                  {hide ? (
                    <>
                      <div className="fw-600 text-sm muted">Spot Diagnosis Challenge — Labels Hidden</div>
                      <p className="text-xs muted" style={{ margin: 0 }}>Identify the condition/anatomy shown, describe findings, and formulate a management plan.</p>
                      <button className="btn btn-sm btn-primary" style={{ marginTop: 'auto' }} onClick={() => setRevealed((r) => ({ ...r, [media.id]: true }))}>
                        <Eye size={13} /> Reveal Diagnosis &amp; Station
                      </button>
                    </>
                  ) : (
                    <>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        <span className="badge badge-blue">{station.category_code}. {station.category_name}</span>
                        <span className="badge badge-accent">{media.is_illustrative ? 'Illustrative Diagram' : 'Uploaded Image'}</span>
                      </div>
                      <div className="fw-700" style={{ fontSize: 14.5 }}>{media.title}</div>
                      <div className="text-xs muted">{media.source_label}</div>
                      <p className="text-xs secondary" style={{ margin: 0 }}>{media.caption || station.diagnosis_name}</p>
                      <button className="btn btn-sm btn-secondary" style={{ marginTop: 'auto' }} onClick={() => onOpenStation(station.id)}>
                        Open Full Station <ArrowRight size={13} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {lightboxMedia && <ImageLightbox media={lightboxMedia} hideCaption={lightboxMedia.hideCaption} onClose={() => setLightboxMedia(null)} />}
    </div>
  );
}
