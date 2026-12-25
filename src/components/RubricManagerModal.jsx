import React, { useState } from 'react';
import { X, Plus, Trash2, Save } from 'lucide-react';
import { api } from '../api.js';

export default function RubricManagerModal({ rubrics = [], onClose, onUpdated }) {
  const [selected, setSelected] = useState(rubrics[0] || null);
  const [name, setName] = useState(rubrics[0]?.name || '');
  const [description, setDescription] = useState(rubrics[0]?.description || '');
  const [criteria, setCriteria] = useState(rubrics[0]?.criteria || []);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const pick = (r) => {
    setIsNew(false);
    setSelected(r);
    setName(r.name);
    setDescription(r.description || '');
    setCriteria(r.criteria.map((c) => ({ ...c })));
  };

  const startNew = () => {
    setIsNew(true);
    setSelected(null);
    setName('My Custom FCPS Rubric');
    setDescription('Personal weighting for rapid viva or mock exam stations.');
    setCriteria([
      { key: 'history_assessment', label: 'History & Clinical Assessment', max: 2, guidance: '' },
      { key: 'diagnosis', label: 'Diagnosis', max: 4, guidance: '' },
      { key: 'management', label: 'Management Plan', max: 4, guidance: '' },
      { key: 'operative_knowledge', label: 'Operative Knowledge', max: 5, guidance: '' },
      { key: 'surgical_anatomy', label: 'Surgical Anatomy', max: 3, guidance: '' },
      { key: 'complications', label: 'Complications', max: 2, guidance: '' }
    ]);
  };

  const save = async () => {
    setSaving(true);
    try {
      if (isNew || !selected) {
        await api('/api/rubrics', { method: 'POST', body: { name, description, criteria } });
      } else {
        await api(`/api/rubrics/${selected.id}`, { method: 'PUT', body: { name, description, criteria } });
      }
      await onUpdated();
      setIsNew(false);
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const del = async (id) => {
    if (!confirm('Delete this custom rubric?')) return;
    try {
      await api(`/api/rubrics/${id}`, { method: 'DELETE' });
      await onUpdated();
    } catch (err) {
      alert(err.message);
    }
  };

  const total = criteria.reduce((s, c) => s + Number(c.max || 0), 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Custom Marking Rubrics</h2>
            <span className="text-xs muted">Tailor domain weights freely — not an official CPSP marking scheme</span>
          </div>
          <button className="btn btn-icon btn-ghost" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="modal-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {rubrics.map((r) => (
              <button key={r.id} className={`pill ${!isNew && selected?.id === r.id ? 'active' : ''}`} onClick={() => pick(r)}>
                {r.name}
              </button>
            ))}
            <button className="btn btn-sm btn-secondary" onClick={startNew}><Plus size={14} /> New Rubric</button>
          </div>

          <div style={{ display: 'grid', gap: 12 }}>
            <div className="grid-even-2" style={{ gap: 10 }}>
              <div className="field"><label>Rubric Name</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
              <div className="field"><label>Total Marks</label><div className="input mono fw-700" style={{ background: 'var(--bg-subtle)' }}>{total} marks</div></div>
            </div>
            <div className="field"><label>Description</label><input className="input" value={description} onChange={(e) => setDescription(e.target.value)} /></div>

            <div style={{ display: 'grid', gap: 8 }}>
              {criteria.map((c, idx) => (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1.5fr 76px 1.2fr 36px', gap: 8, alignItems: 'center' }}>
                  <input className="input" value={c.label} onChange={(e) => setCriteria(criteria.map((x, i) => i === idx ? { ...x, label: e.target.value } : x))} placeholder="Domain label" />
                  <input className="input mono" type="number" min="1" max="20" value={c.max} onChange={(e) => setCriteria(criteria.map((x, i) => i === idx ? { ...x, max: Number(e.target.value) } : x))} />
                  <input className="input" value={c.guidance || ''} onChange={(e) => setCriteria(criteria.map((x, i) => i === idx ? { ...x, guidance: e.target.value } : x))} placeholder="Guidance…" />
                  <button type="button" className="btn btn-icon btn-ghost" onClick={() => setCriteria(criteria.filter((_, i) => i !== idx))}><Trash2 size={14} /></button>
                </div>
              ))}
              <button type="button" className="btn btn-sm btn-secondary" style={{ width: 'fit-content' }} onClick={() => setCriteria([...criteria, { key: `dom_${Date.now()}`, label: 'New Domain', max: 2, guidance: '' }])}>
                <Plus size={14} /> Add Domain
              </button>
            </div>
          </div>
        </div>
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <div>
            {!isNew && selected && !selected.is_default && (
              <button className="btn btn-danger" onClick={() => del(selected.id)}><Trash2 size={14} /> Delete</button>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary" onClick={onClose}>Close</button>
            <button className="btn btn-primary" onClick={save} disabled={saving}><Save size={15} /> {saving ? 'Saving…' : isNew ? 'Create Rubric' : 'Update Rubric'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
