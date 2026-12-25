import React, { useState, useEffect } from 'react';
import { X, Award, AlertCircle, CheckCircle2 } from 'lucide-react';
import { api } from '../api.js';

export default function ScoringModal({
  station, rubrics = [], mode = 'learning', examSessionId = null,
  responses = {}, durationSeconds = 0, onClose, onSaved
}) {
  const defaultRubric = rubrics.find((r) => r.is_default) || rubrics[0];
  const [rubricId, setRubricId] = useState(defaultRubric?.id || 'rubric-default');
  const activeRubric = rubrics.find((r) => r.id === rubricId) || defaultRubric;
  const criteria = activeRubric?.criteria || [];

  const [scores, setScores] = useState({});
  const [missedInput, setMissedInput] = useState('');
  const [missedPoints, setMissedPoints] = useState([]);
  const [incorrectNotes, setIncorrectNotes] = useState('');
  const [improvementAreas, setImprovementAreas] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const init = {};
    criteria.forEach((c) => { init[c.key] = Math.round(c.max * 0.75 * 2) / 2; });
    setScores(init);
  }, [rubricId]);

  const totalMax = criteria.reduce((s, c) => s + Number(c.max || 0), 0) || 20;
  const obtained = criteria.reduce((s, c) => s + Math.min(Number(c.max || 0), Math.max(0, Number(scores[c.key] ?? 0))), 0);
  const pct = totalMax > 0 ? Math.round((obtained / totalMax) * 100) : 0;

  const addMissed = () => {
    const v = missedInput.trim();
    if (!v) return;
    setMissedPoints((p) => [...p, v]);
    setMissedInput('');
  };

  const quickMissedSuggestions = (station?.model_answer?.examiner_points || []).slice(0, 3);

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = await api('/api/attempts', {
        method: 'POST',
        body: {
          station_id: station.id,
          exam_session_id: examSessionId,
          rubric_id: activeRubric?.id || 'rubric-default',
          mode,
          responses,
          domain_scores: scores,
          missed_points: missedPoints,
          incorrect_notes: incorrectNotes,
          improvement_areas: improvementAreas,
          duration_seconds: durationSeconds
        }
      });
      onSaved(data.attempt);
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const gradeBadge = pct >= 75 ? 'badge-emerald' : pct >= 60 ? 'badge-amber' : 'badge-crimson';
  const gradeLabel = pct >= 75 ? 'Strong Pass' : pct >= 60 ? 'Borderline / Review' : 'Weak — Priority Revision';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Examiner Marking &amp; Self-Assessment</h2>
            <span className="text-xs muted">{station?.title} · Custom Study Rubric (not an official CPSP marking scheme)</span>
          </div>
          <button className="btn btn-icon btn-ghost" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="modal-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, padding: '12px 16px', borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)' }}>
            <div className="field" style={{ minWidth: 260, flex: 1 }}>
              <label>Marking Rubric Template</label>
              <select className="select" value={rubricId} onChange={(e) => setRubricId(e.target.value)}>
                {rubrics.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.1 }}>
                {obtained.toFixed(1).replace(/\.0$/, '')} <span className="muted" style={{ fontSize: 16 }}>/ {totalMax}</span>
              </div>
              <span className={`badge ${gradeBadge}`} style={{ marginTop: 4 }}>
                {pct >= 60 ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />} {pct}% · {gradeLabel}
              </span>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {criteria.map((c) => {
              const val = Number(scores[c.key] ?? 0);
              return (
                <div key={c.key} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 68px', gap: 12, alignItems: 'center', padding: '10px 12px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
                  <div>
                    <div className="fw-600 text-sm">{c.label}</div>
                    {c.guidance && <div className="text-xs muted">{c.guidance}</div>}
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={c.max}
                    step="0.5"
                    value={val}
                    onChange={(e) => setScores((s) => ({ ...s, [c.key]: Number(e.target.value) }))}
                    style={{ accentColor: 'var(--accent)', width: '100%' }}
                  />
                  <div className="mono fw-700 text-sm" style={{ textAlign: 'right' }}>
                    {val.toFixed(1).replace(/\.0$/, '')} / {c.max}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 18, display: 'grid', gap: 12 }}>
            <div className="field">
              <label>Missed Key Points</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  className="input"
                  placeholder="e.g. Forgot to subtract elapsed time in Parkland formula"
                  value={missedInput}
                  onChange={(e) => setMissedInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addMissed(); } }}
                />
                <button type="button" className="btn btn-secondary" onClick={addMissed}>Add</button>
              </div>
              {quickMissedSuggestions.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                  <span className="text-xs muted">Quick-tag examiner pearl:</span>
                  {quickMissedSuggestions.map((pt, i) => (
                    <button
                      key={i}
                      type="button"
                      className="pill"
                      style={{ fontSize: 11, padding: '3px 9px' }}
                      onClick={() => !missedPoints.includes(pt) && setMissedPoints((p) => [...p, pt])}
                    >
                      + {pt.slice(0, 48)}{pt.length > 48 ? '…' : ''}
                    </button>
                  ))}
                </div>
              )}
              {missedPoints.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  {missedPoints.map((mp, i) => (
                    <span key={i} className="badge badge-crimson" style={{ cursor: 'pointer' }} onClick={() => setMissedPoints((p) => p.filter((_, idx) => idx !== i))}>
                      {mp} ×
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="grid-even-2" style={{ gap: 12 }}>
              <div className="field">
                <label>Incorrect Answers / Pitfalls Noted</label>
                <textarea className="textarea" placeholder="Record any misconceptions or wrong classification recalled…" value={incorrectNotes} onChange={(e) => setIncorrectNotes(e.target.value)} />
              </div>
              <div className="field">
                <label>Areas Requiring Improvement / Revision Topics</label>
                <textarea className="textarea" placeholder="e.g. Revise Mathes & Nahai flaps, AJCC 8th melanoma margins…" value={improvementAreas} onChange={(e) => setImprovementAreas(e.target.value)} />
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
            <Award size={16} /> {saving ? 'Saving Score…' : `Save Marks (${pct}%)`}
          </button>
        </div>
      </div>
    </div>
  );
}
