import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft, Star, Eye, EyeOff, Award, Download, Edit3, Trash2, Upload,
  FileText, BookOpen, AlertCircle, CheckCircle2, Maximize2, Save, Clock, Play, Pause, RotateCcw
} from 'lucide-react';
import { api, downloadWithAuth, formatDuration } from '../api.js';
import LundBrowderTool from '../components/LundBrowderTool.jsx';
import ImageLightbox from '../components/ImageLightbox.jsx';
import ScoringModal from '../components/ScoringModal.jsx';

function ModelList({ items }) {
  if (!items) return null;
  if (Array.isArray(items)) {
    return (
      <ul>
        {items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    );
  }
  return <p style={{ margin: 0, fontSize: 13.75 }}>{items}</p>;
}

export default function StationDetailPage({
  station, attempts = [], rubrics = [], onBack, onReload, onEdit, onDelete, onToast
}) {
  const [revealedTasks, setRevealedTasks] = useState({});
  const [showModel, setShowModel] = useState(false);
  const [lightboxMedia, setLightboxMedia] = useState(null);
  const [showScoring, setShowScoring] = useState(false);
  const [notes, setNotes] = useState(station?.user_state?.personal_notes || '');
  const [savingNotes, setSavingNotes] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [timerSec, setTimerSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    setNotes(station?.user_state?.personal_notes || '');
    setRevealedTasks({});
    setShowModel(false);
    setTimerSec(0);
    setTimerRunning(false);
  }, [station?.id]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => setTimerSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  if (!station) return <div className="muted" style={{ padding: 40 }}>Loading station…</div>;

  const toggleFav = async () => {
    const next = !station.user_state?.is_favourite;
    await api(`/api/stations/${station.id}/state`, { method: 'PUT', body: { is_favourite: next } });
    onToast(next ? 'Bookmarked to Favourites' : 'Removed from Favourites', 'success');
    onReload();
  };

  const saveNotes = async () => {
    setSavingNotes(true);
    try {
      await api(`/api/stations/${station.id}/state`, { method: 'PUT', body: { personal_notes: notes } });
      onToast('Personal notes saved to SQLite', 'success');
      onReload();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setSavingNotes(false);
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('title', file.name);
      fd.append('source_label', file.type === 'application/pdf' ? 'Trainee-uploaded PDF teaching material' : 'Trainee-uploaded clinical image');
      await api(`/api/stations/${station.id}/media`, { method: 'POST', body: fd });
      onToast('Teaching asset uploaded successfully', 'success');
      onReload();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const deleteMedia = async (mediaId) => {
    if (!confirm('Remove this attached file?')) return;
    await api(`/api/media/${mediaId}`, { method: 'DELETE' });
    onToast('Attachment removed');
    onReload();
  };

  const images = (station.media || []).filter((m) => m.media_type === 'image');
  const pdfs = (station.media || []).filter((m) => m.media_type === 'pdf');
  const ma = station.model_answer || {};

  return (
    <div>
      {/* Top Action Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <button className="btn btn-secondary btn-sm" onClick={onBack}>
          <ArrowLeft size={15} /> Back to Stations
        </button>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          {/* Optional Study Stopwatch */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '3px 8px' }}>
            <Clock size={14} className="muted" />
            <span className="mono text-sm fw-600">{formatDuration(timerSec)}</span>
            <button className="btn btn-icon btn-ghost" style={{ width: 26, minHeight: 26 }} onClick={() => setTimerRunning((r) => !r)} title="Start/Pause timer">
              {timerRunning ? <Pause size={13} /> : <Play size={13} />}
            </button>
            <button className="btn btn-icon btn-ghost" style={{ width: 26, minHeight: 26 }} onClick={() => { setTimerRunning(false); setTimerSec(0); }} title="Reset timer">
              <RotateCcw size={12} />
            </button>
          </div>

          <button className="btn btn-sm btn-secondary" onClick={toggleFav}>
            <Star size={14} fill={station.user_state?.is_favourite ? '#D97706' : 'none'} color={station.user_state?.is_favourite ? '#D97706' : 'currentColor'} />
            {station.user_state?.is_favourite ? 'Saved' : 'Bookmark'}
          </button>
          <button className="btn btn-sm btn-secondary" onClick={() => downloadWithAuth(`/api/export/pdf/station/${station.id}`, `${station.slug}.pdf`)}>
            <Download size={14} /> PDF Handout
          </button>
          <button className="btn btn-sm btn-secondary" onClick={() => onEdit(station)}>
            <Edit3 size={14} /> Edit
          </button>
          <button className="btn btn-sm btn-danger" onClick={() => onDelete(station)}>
            <Trash2 size={14} />
          </button>
          <button className="btn btn-sm btn-primary" onClick={() => setShowScoring(true)}>
            <Award size={14} /> Score Station
          </button>
        </div>
      </div>

      {/* Provenance Banner */}
      <div className="disclaimer-strip">
        <AlertCircle size={15} style={{ flexShrink: 0 }} />
        <span>
          <strong>{station.provenance}</strong> · Designed for FCPS Plastic Surgery TOACS practice (not an official CPSP exam question). Visual diagrams are clearly marked illustrative educational schematics unless labelled otherwise.
        </span>
      </div>

      {/* Station Introduction Card */}
      <div className="case-banner">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 10 }}>
          <span className="badge badge-blue">{station.category_code}. {station.category_name}</span>
          <span className="badge badge-neutral">{station.subtopic}</span>
          <span className="badge badge-accent">{station.difficulty}</span>
          <span className="badge badge-neutral mono">{station.estimated_minutes} min</span>
          {station.user_state?.last_score_pct !== null && station.user_state?.last_score_pct !== undefined && (
            <span className={`badge mono ${station.user_state.last_score_pct >= 75 ? 'badge-emerald' : station.user_state.last_score_pct >= 60 ? 'badge-amber' : 'badge-crimson'}`}>
              <CheckCircle2 size={11} /> Last: {Math.round(station.user_state.last_score_pct)}%
            </span>
          )}
        </div>

        <h1 className="serif" style={{ fontSize: 27, margin: '0 0 8px', lineHeight: 1.25 }}>{station.title}</h1>
        <p style={{ margin: '0 0 14px', fontSize: 15, color: 'var(--text-secondary)' }}>
          <strong>Presenting Complaint:</strong> {station.presenting_complaint}
        </p>

        <div style={{ display: 'grid', gap: 12, fontSize: 14.5 }}>
          <div style={{ padding: '14px 16px', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}>
            <strong className="text-xs muted" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>Clinical Scenario</strong>
            <p style={{ margin: '5px 0 0' }}>{station.scenario}</p>
          </div>

          <div className={station.history ? 'grid-even-2' : ''} style={{ gap: 12 }}>
            {station.history && (
              <div>
                <strong className="text-xs muted" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>Relevant History</strong>
                <p style={{ margin: '4px 0 0', fontSize: 13.75 }}>{station.history}</p>
              </div>
            )}
            <div>
              <strong className="text-xs muted" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>Clinical Examination Findings</strong>
              <p style={{ margin: '4px 0 0', fontSize: 13.75 }}>{station.exam_findings || '—'}</p>
            </div>
          </div>

          {station.investigations_text && (
            <div>
              <strong className="text-xs muted" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>Investigations / Imaging</strong>
              <p style={{ margin: '4px 0 0', fontSize: 13.75 }}>{station.investigations_text}</p>
            </div>
          )}
        </div>

        <div className="vitals-grid">
          <div className="vital-tile">
            <div className="vital-label">Patient</div>
            <div className="vital-value">{station.patient_age || '—'} {station.patient_gender || ''}</div>
          </div>
          <div className="vital-tile">
            <div className="vital-label">Region</div>
            <div className="vital-value" style={{ fontSize: 12.5 }}>{station.anatomical_region || '—'}</div>
          </div>
          {Object.entries(station.vitals || {}).map(([k, v]) => (
            <div key={k} className="vital-tile">
              <div className="vital-label">{k}</div>
              <div className="vital-value">{String(v)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Media: Clinical Diagrams / Uploaded Photos / PDFs */}
      <div className="card" style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>Clinical Diagrams, Photographs &amp; PDF Materials</h3>
          <div>
            <input ref={fileRef} type="file" accept="image/*,application/pdf" style={{ display: 'none' }} onChange={handleUpload} />
            <button className="btn btn-sm btn-secondary" onClick={() => fileRef.current?.click()} disabled={uploading}>
              <Upload size={14} /> {uploading ? 'Uploading…' : 'Upload Image / PDF'}
            </button>
          </div>
        </div>

        {images.length === 0 && pdfs.length === 0 ? (
          <p className="text-sm muted" style={{ margin: 0 }}>No visual assets attached yet. Upload your own teaching photographs, radiographs, CT slices, or reference PDFs.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
            {images.map((m) => (
              <div key={m.id} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', background: 'var(--bg-subtle)' }}>
                <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setLightboxMedia(m)}>
                  <img src={m.url || m.file_path} alt={m.title} style={{ width: '100%', height: 210, objectFit: 'contain', background: '#F9FAFC', display: 'block' }} />
                  <span style={{ position: 'absolute', right: 8, bottom: 8, background: 'rgba(15,23,42,0.72)', color: '#fff', borderRadius: 6, padding: '3px 7px', fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Maximize2 size={11} /> Zoom
                  </span>
                </div>
                <div style={{ padding: '10px 12px' }}>
                  <div className="fw-600 text-sm">{m.title}</div>
                  <div className="text-xs muted" style={{ marginTop: 2 }}>{m.source_label}</div>
                  {m.caption && <div className="text-xs secondary" style={{ marginTop: 4 }}>{m.caption}</div>}
                  {!m.file_path.startsWith('/diagrams/') && (
                    <button className="btn btn-sm btn-ghost" style={{ marginTop: 6, padding: '0 6px', color: 'var(--crimson)' }} onClick={() => deleteMedia(m.id)}>
                      <Trash2 size={12} /> Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
            {pdfs.map((m) => (
              <div key={m.id} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FileText size={20} style={{ color: 'var(--crimson)' }} />
                  <span className="fw-600 text-sm">{m.title}</span>
                </div>
                <span className="text-xs muted">{m.source_label}</span>
                <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                  <a href={m.url} target="_blank" rel="noreferrer" className="btn btn-sm btn-secondary">Open PDF</a>
                  <button className="btn btn-sm btn-ghost" style={{ color: 'var(--crimson)' }} onClick={() => deleteMedia(m.id)}><Trash2 size={13} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Lund & Browder Calculator on Burns stations */}
      {station.interactive_tool === 'lund-browder' && <LundBrowderTool />}

      {/* Candidate Tasks — Individual Reveal (Learning Mode) */}
      <div style={{ marginTop: 22, marginBottom: 18 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Candidate Examination Tasks</h2>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="btn btn-sm btn-secondary"
              onClick={() => {
                const allShown = station.tasks.every((t) => revealedTasks[t.id]);
                const next = {};
                station.tasks.forEach((t) => (next[t.id] = !allShown));
                setRevealedTasks(next);
              }}
            >
              {station.tasks.every((t) => revealedTasks[t.id]) ? <EyeOff size={14} /> : <Eye size={14} />}
              {station.tasks.every((t) => revealedTasks[t.id]) ? 'Hide Tasks' : 'Reveal All Tasks'}
            </button>
            <button className="btn btn-sm btn-primary" onClick={() => setShowModel((v) => !v)}>
              <BookOpen size={14} /> {showModel ? 'Hide Model Answer' : 'Reveal Model Answer'}
            </button>
          </div>
        </div>

        {(station.tasks || []).map((t, idx) => {
          const isRevealed = Boolean(revealedTasks[t.id]) || idx === 0;
          return (
            <div key={t.id} className="task-item">
              <div className="task-header" style={{ cursor: 'pointer' }} onClick={() => setRevealedTasks((r) => ({ ...r, [t.id]: !isRevealed }))}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <span className="task-num">{idx + 1}</span>
                  <div>
                    <div className="fw-600" style={{ fontSize: 14.5 }}>
                      {isRevealed ? t.question : 'Click to reveal this examination task…'}
                    </div>
                  </div>
                </div>
                <span className="badge badge-neutral mono">{t.marks} marks</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Model Answer Section */}
      {showModel && (
        <div className="card" style={{ marginBottom: 18, borderColor: 'var(--accent)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 className="serif" style={{ margin: 0, fontSize: 22, color: 'var(--accent-text)' }}>Structured Model Answer</h2>
            <button className="btn btn-sm btn-primary" onClick={() => setShowScoring(true)}>
              <Award size={14} /> Self-Score This Attempt
            </button>
          </div>

          {ma.diagnosis && <div className="model-section"><h4>Expected Diagnosis</h4><p style={{ margin: 0, fontWeight: 600 }}>{ma.diagnosis}</p></div>}
          {ma.key_findings?.length > 0 && <div className="model-section"><h4>Important Clinical Findings</h4><ModelList items={ma.key_findings} /></div>}
          {ma.differentials?.length > 0 && <div className="model-section"><h4>Differential Diagnoses</h4><ModelList items={ma.differentials} /></div>}
          {ma.classification && <div className="model-section"><h4>Relevant Classification</h4><p style={{ margin: 0, whiteSpace: 'pre-line', fontSize: 13.75 }}>{ma.classification}</p></div>}
          {ma.investigations?.length > 0 && <div className="model-section"><h4>Investigations</h4><ModelList items={ma.investigations} /></div>}
          {ma.management?.length > 0 && <div className="model-section"><h4>Management Plan</h4><ModelList items={ma.management} /></div>}
          {ma.procedure && <div className="model-section"><h4>Operative Procedure</h4><p style={{ margin: 0, fontWeight: 600 }}>{ma.procedure}</p></div>}
          {ma.operative_steps?.length > 0 && (
            <div className="model-section">
              <h4>Step-by-Step Surgical Technique</h4>
              <ol>{ma.operative_steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
            </div>
          )}
          {ma.anatomy?.length > 0 && <div className="model-section"><h4>Relevant Surgical Anatomy</h4><ModelList items={ma.anatomy} /></div>}
          {ma.complications?.length > 0 && <div className="model-section"><h4>Complications &amp; Management</h4><ModelList items={ma.complications} /></div>}
          {ma.examiner_points?.length > 0 && (
            <div className="model-section" style={{ background: 'var(--amber-soft)' }}>
              <h4 style={{ color: 'var(--amber)' }}>Important Examiner Discussion Points</h4>
              <ModelList items={ma.examiner_points} />
            </div>
          )}

          {station.references?.length > 0 && (
            <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
              <strong className="text-xs muted" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>Established References</strong>
              <ul className="text-sm secondary" style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                {station.references.map((ref, i) => <li key={i}>{ref}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Personal Notes & Attempt History */}
      <div className="grid-even-2">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <h3 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>Personal Study Notes</h3>
            <button className="btn btn-sm btn-primary" onClick={saveNotes} disabled={savingNotes}>
              <Save size={13} /> {savingNotes ? 'Saving…' : 'Save Notes'}
            </button>
          </div>
          <textarea
            className="textarea"
            style={{ minHeight: 120 }}
            placeholder="Record personal viva pearls, consultant feedback, mnemonic tips, or local protocol reminders…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div className="card">
          <h3 style={{ margin: '0 0 10px', fontSize: 15.5, fontWeight: 700 }}>Previous Attempts ({attempts.length})</h3>
          {attempts.length === 0 ? (
            <p className="text-sm muted" style={{ margin: 0 }}>You haven't scored this station yet. Click "Score Station" after answering.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {attempts.slice(0, 5).map((a) => (
                <div key={a.id} style={{ padding: '9px 12px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="text-xs muted">{(a.completed_at || '').slice(0, 10)} · {a.mode}</span>
                    <span className={`badge mono ${a.percentage >= 75 ? 'badge-emerald' : a.percentage >= 60 ? 'badge-amber' : 'badge-crimson'}`}>
                      {a.marks_obtained}/{a.total_marks} ({Math.round(a.percentage)}%)
                    </span>
                  </div>
                  {a.missed_points?.length > 0 && (
                    <div className="text-xs" style={{ color: 'var(--crimson)', marginTop: 4 }}>Missed: {a.missed_points.join('; ')}</div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {lightboxMedia && <ImageLightbox media={lightboxMedia} onClose={() => setLightboxMedia(null)} />}
      {showScoring && (
        <ScoringModal
          station={station}
          rubrics={rubrics}
          mode="learning"
          durationSeconds={timerSec}
          onClose={() => setShowScoring(false)}
          onSaved={(att) => {
            setShowScoring(false);
            onToast(`Saved attempt: ${att.marks_obtained}/${att.total_marks} (${Math.round(att.percentage)}%)`, 'success');
            onReload();
          }}
        />
      )}
    </div>
  );
}
