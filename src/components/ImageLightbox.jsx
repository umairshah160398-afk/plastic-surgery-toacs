import React, { useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw, Info } from 'lucide-react';

export default function ImageLightbox({ media, onClose, hideCaption = false }) {
  const [zoom, setZoom] = useState(1);
  if (!media) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{hideCaption ? 'Image-Based Assessment View' : media.title}</h2>
            <span className="text-xs muted">{media.source_label || (media.is_illustrative ? 'Illustrative Educational Diagram — Not a patient photograph' : 'Clinical Image')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button className="btn btn-icon btn-secondary" onClick={() => setZoom((z) => Math.max(0.75, z - 0.25))} title="Zoom out"><ZoomOut size={16} /></button>
            <span className="mono text-xs fw-600" style={{ minWidth: 42, textAlign: 'center' }}>{Math.round(zoom * 100)}%</span>
            <button className="btn btn-icon btn-secondary" onClick={() => setZoom((z) => Math.min(3, z + 0.25))} title="Zoom in"><ZoomIn size={16} /></button>
            <button className="btn btn-icon btn-secondary" onClick={() => setZoom(1)} title="Reset zoom"><RotateCcw size={15} /></button>
            <button className="btn btn-icon btn-ghost" onClick={onClose} title="Close"><X size={18} /></button>
          </div>
        </div>
        <div className="modal-body">
          <div className="lightbox-img-wrap">
            <img
              src={media.url || media.file_path}
              alt={media.title}
              style={{
                maxWidth: zoom === 1 ? '100%' : 'none',
                width: zoom === 1 ? 'auto' : `${zoom * 100}%`,
                maxHeight: zoom === 1 ? '62vh' : 'none',
                borderRadius: 6,
                transition: 'width 0.15s ease'
              }}
            />
          </div>
          {!hideCaption && media.caption && (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginTop: 12, padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', fontSize: 13 }}>
              <Info size={16} style={{ flexShrink: 0, marginTop: 2, color: 'var(--accent-text)' }} />
              <span>{media.caption}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
