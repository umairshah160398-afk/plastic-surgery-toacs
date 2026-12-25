import React, { useState } from 'react';
import { X, Plus, Trash2, Save } from 'lucide-react';
import { api } from '../api.js';

export default function CaseEditorModal({ station = null, categories = [], onClose, onSaved }) {
  const isEdit = Boolean(station?.id);
  const [form, setForm] = useState({
    title: station?.title || '',
    category_id: station?.category_id || (categories[0]?.id || 'cat-burns'),
    subtopic: station?.subtopic || '',
    patient_age: station?.patient_age || '',
    patient_gender: station?.patient_gender || '',
    presenting_complaint: station?.presenting_complaint || '',
    scenario: station?.scenario || '',
    history: station?.history || '',
    exam_findings: station?.exam_findings || '',
    investigations_text: station?.investigations_text || '',
    diagnosis_name: station?.diagnosis_name || '',
    procedure_name: station?.procedure_name || '',
    anatomical_region: station?.anatomical_region || '',
    difficulty: station?.difficulty || 'Core FCPS',
    estimated_minutes: station?.estimated_minutes || 7,
    provenance: station?.provenance || 'User-Added Case',
    is_image_based: Boolean(station?.is_image_based),
    tagsText: (station?.tags || []).join(', '),
    refsText: (station?.references || []).join('\n'),
    ma_diagnosis: station?.model_answer?.diagnosis || '',
    ma_classification: station?.model_answer?.classification || '',
    ma_procedure: station?.model_answer?.procedure || '',
    ma_management: Array.isArray(station?.model_answer?.management) ? station.model_answer.management.join('\n') : (station?.model_answer?.management || ''),
    ma_steps: Array.isArray(station?.model_answer?.operative_steps) ? station.model_answer.operative_steps.join('\n') : (station?.model_answer?.operative_steps || ''),
    ma_anatomy: Array.isArray(station?.model_answer?.anatomy) ? station.model_answer.anatomy.join('\n') : (station?.model_answer?.anatomy || ''),
    ma_complications: Array.isArray(station?.model_answer?.complications) ? station.model_answer.complications.join('\n') : (station?.model_answer?.complications || ''),
    ma_points: Array.isArray(station?.model_answer?.examiner_points) ? station.model_answer.examiner_points.join('\n') : (station?.model_answer?.examiner_points || ''),
    ma_differentials: Array.isArray(station?.model_answer?.differentials) ? station.model_answer.differentials.join('\n') : (station?.model_answer?.differentials || ''),
    ma_findings: Array.isArray(station?.model_answer?.key_findings) ? station.model_answer.key_findings.join('\n') : (station?.model_answer?.key_findings || ''),
    ma_investigations: Array.isArray(station?.model_answer?.investigations) ? station.model_answer.investigations.join('\n') : (station?.model_answer?.investigations || '')
  });

  const [tasks, setTasks] = useState(
    station?.tasks?.length
      ? station.tasks
      : [
          { id: 't1', question: 'What is your primary diagnosis and relevant differential diagnoses?', marks: 4 },
          { id: 't2', question: 'Outline your clinical management plan and key operative steps.', marks: 6 },
          { id: 't3', question: 'What complications may occur and how would you manage them?', marks: 4 }
        ]
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const splitLines = (txt) => String(txt || '').split('\n').map((s) => s.trim()).filter(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        category_id: form.category_id,
        subtopic: form.subtopic,
        patient_age: form.patient_age,
        patient_gender: form.patient_gender,
        presenting_complaint: form.presenting_complaint,
        scenario: form.scenario,
        history: form.history,
        exam_findings: form.exam_findings,
        investigations_text: form.investigations_text,
        diagnosis_name: form.diagnosis_name,
        procedure_name: form.procedure_name,
        anatomical_region: form.anatomical_region,
        difficulty: form.difficulty,
        estimated_minutes: Number(form.estimated_minutes) || 7,
        provenance: form.provenance,
        is_image_based: form.is_image_based,
        tags: form.tagsText.split(',').map((t) => t.trim()).filter(Boolean),
        references: splitLines(form.refsText),
        tasks: tasks.filter((t) => t.question.trim()),
        model_answer: {
          diagnosis: form.ma_diagnosis,
          key_findings: splitLines(form.ma_findings),
          differentials: splitLines(form.ma_differentials),
          classification: form.ma_classification,
          investigations: splitLines(form.ma_investigations),
          management: splitLines(form.ma_management),
          procedure: form.ma_procedure,
          operative_steps: splitLines(form.ma_steps),
          anatomy: splitLines(form.ma_anatomy),
          complications: splitLines(form.ma_complications),
          examiner_points: splitLines(form.ma_points)
        }
      };
      const data = isEdit
        ? await api(`/api/stations/${station.id}`, { method: 'PUT', body: payload })
        : await api('/api/stations', { method: 'POST', body: payload });
      onSaved(data.station);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? 'Edit TOACS Station' : 'Add New TOACS Station'}</h2>
          <button className="btn btn-icon btn-ghost" onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'contents' }}>
          <div className="modal-body" style={{ display: 'grid', gap: 16 }}>
            {error && <div style={{ padding: 10, borderRadius: 'var(--radius-sm)', background: 'var(--crimson-soft)', color: 'var(--crimson)', fontSize: 13 }}>{error}</div>}

            <div className="grid-even-2" style={{ gap: 12 }}>
              <div className="field">
                <label>Station Title *</label>
                <input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Dupuytren Contracture — Regional Fasciectomy" />
              </div>
              <div className="field">
                <label>Category *</label>
                <select className="select" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.code}. {c.name}</option>)}
                </select>
              </div>
            </div>

            <div className="grid-3" style={{ gap: 10 }}>
              <div className="field">
                <label>Subtopic</label>
                <input className="input" value={form.subtopic} onChange={(e) => setForm({ ...form, subtopic: e.target.value })} placeholder="e.g. Dupuytren contracture" />
              </div>
              <div className="field">
                <label>Difficulty</label>
                <select className="select" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
                  <option value="Core FCPS">Core FCPS</option>
                  <option value="High-Yield FCPS">High-Yield FCPS</option>
                  <option value="Advanced Viva">Advanced Viva</option>
                </select>
              </div>
              <div className="field">
                <label>Source / Provenance</label>
                <select className="select" value={form.provenance} onChange={(e) => setForm({ ...form, provenance: e.target.value })}>
                  <option value="User-Added Case">User-Added Case</option>
                  <option value="Verified Teaching Material">Verified Teaching Material</option>
                  <option value="AI-Generated Practice Case">AI-Generated Practice Case</option>
                </select>
              </div>
            </div>

            <div className="grid-3" style={{ gap: 10 }}>
              <div className="field"><label>Patient Age</label><input className="input" value={form.patient_age} onChange={(e) => setForm({ ...form, patient_age: e.target.value })} placeholder="e.g. 56 years" /></div>
              <div className="field"><label>Gender</label><input className="input" value={form.patient_gender} onChange={(e) => setForm({ ...form, patient_gender: e.target.value })} placeholder="Male / Female" /></div>
              <div className="field"><label>Anatomical Region</label><input className="input" value={form.anatomical_region} onChange={(e) => setForm({ ...form, anatomical_region: e.target.value })} placeholder="e.g. Ring & Little Finger" /></div>
            </div>

            <div className="grid-even-2" style={{ gap: 10 }}>
              <div className="field"><label>Primary Diagnosis (searchable)</label><input className="input" value={form.diagnosis_name} onChange={(e) => setForm({ ...form, diagnosis_name: e.target.value })} /></div>
              <div className="field"><label>Key Procedure (searchable)</label><input className="input" value={form.procedure_name} onChange={(e) => setForm({ ...form, procedure_name: e.target.value })} /></div>
            </div>

            <div className="field"><label>Presenting Complaint</label><input className="input" value={form.presenting_complaint} onChange={(e) => setForm({ ...form, presenting_complaint: e.target.value })} /></div>
            <div className="field"><label>Clinical Scenario *</label><textarea className="textarea" required value={form.scenario} onChange={(e) => setForm({ ...form, scenario: e.target.value })} /></div>
            <div className="grid-even-2" style={{ gap: 10 }}>
              <div className="field"><label>Relevant History</label><textarea className="textarea" value={form.history} onChange={(e) => setForm({ ...form, history: e.target.value })} /></div>
              <div className="field"><label>Clinical Examination Findings</label><textarea className="textarea" value={form.exam_findings} onChange={(e) => setForm({ ...form, exam_findings: e.target.value })} /></div>
            </div>
            <div className="field"><label>Investigations / Imaging Summary</label><textarea className="textarea" style={{ minHeight: 58 }} value={form.investigations_text} onChange={(e) => setForm({ ...form, investigations_text: e.target.value })} /></div>

            {/* Candidate Tasks */}
            <div style={{ padding: 14, borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <strong className="text-sm">Candidate Examination Tasks</strong>
                <button type="button" className="btn btn-sm btn-secondary" onClick={() => setTasks([...tasks, { id: `t${Date.now()}`, question: '', marks: 3 }])}>
                  <Plus size={13} /> Add Task
                </button>
              </div>
              {tasks.map((t, idx) => (
                <div key={t.id} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                  <span className="task-num">{idx + 1}</span>
                  <input className="input" placeholder="Task prompt…" value={t.question} onChange={(e) => setTasks(tasks.map((x, i) => i === idx ? { ...x, question: e.target.value } : x))} />
                  <input className="input mono" type="number" min="1" max="20" style={{ width: 68 }} value={t.marks} onChange={(e) => setTasks(tasks.map((x, i) => i === idx ? { ...x, marks: Number(e.target.value) } : x))} />
                  <button type="button" className="btn btn-icon btn-ghost" onClick={() => setTasks(tasks.filter((_, i) => i !== idx))}><Trash2 size={14} /></button>
                </div>
              ))}
            </div>

            {/* Model Answers */}
            <div style={{ padding: 14, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', display: 'grid', gap: 10 }}>
              <strong className="text-sm" style={{ color: 'var(--accent-text)' }}>Structured Model Answer (one bullet per line where appropriate)</strong>
              <div className="field"><label>Expected Diagnosis</label><input className="input" value={form.ma_diagnosis} onChange={(e) => setForm({ ...form, ma_diagnosis: e.target.value })} /></div>
              <div className="grid-even-2" style={{ gap: 10 }}>
                <div className="field"><label>Key Findings (lines)</label><textarea className="textarea" value={form.ma_findings} onChange={(e) => setForm({ ...form, ma_findings: e.target.value })} /></div>
                <div className="field"><label>Differentials (lines)</label><textarea className="textarea" value={form.ma_differentials} onChange={(e) => setForm({ ...form, ma_differentials: e.target.value })} /></div>
              </div>
              <div className="grid-even-2" style={{ gap: 10 }}>
                <div className="field"><label>Classification</label><textarea className="textarea" style={{ minHeight: 62 }} value={form.ma_classification} onChange={(e) => setForm({ ...form, ma_classification: e.target.value })} /></div>
                <div className="field"><label>Investigations (lines)</label><textarea className="textarea" style={{ minHeight: 62 }} value={form.ma_investigations} onChange={(e) => setForm({ ...form, ma_investigations: e.target.value })} /></div>
              </div>
              <div className="field"><label>Management Plan (lines)</label><textarea className="textarea" value={form.ma_management} onChange={(e) => setForm({ ...form, ma_management: e.target.value })} /></div>
              <div className="field"><label>Operative Procedure</label><input className="input" value={form.ma_procedure} onChange={(e) => setForm({ ...form, ma_procedure: e.target.value })} /></div>
              <div className="field"><label>Step-by-Step Technique (lines)</label><textarea className="textarea" value={form.ma_steps} onChange={(e) => setForm({ ...form, ma_steps: e.target.value })} /></div>
              <div className="grid-even-2" style={{ gap: 10 }}>
                <div className="field"><label>Relevant Anatomy (lines)</label><textarea className="textarea" value={form.ma_anatomy} onChange={(e) => setForm({ ...form, ma_anatomy: e.target.value })} /></div>
                <div className="field"><label>Complications &amp; Management (lines)</label><textarea className="textarea" value={form.ma_complications} onChange={(e) => setForm({ ...form, ma_complications: e.target.value })} /></div>
              </div>
              <div className="field"><label>Examiner Discussion Points (lines)</label><textarea className="textarea" value={form.ma_points} onChange={(e) => setForm({ ...form, ma_points: e.target.value })} /></div>
            </div>

            <div className="grid-even-2" style={{ gap: 10 }}>
              <div className="field"><label>References (one per line)</label><textarea className="textarea" style={{ minHeight: 64 }} value={form.refsText} onChange={(e) => setForm({ ...form, refsText: e.target.value })} placeholder="Grabb and Smith's Plastic Surgery..." /></div>
              <div className="field"><label>Tags (comma-separated) &amp; Duration</label>
                <input className="input" value={form.tagsText} onChange={(e) => setForm({ ...form, tagsText: e.target.value })} placeholder="dupuytren, hand, contracture" />
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, cursor: 'pointer' }}>
                    <input type="checkbox" checked={form.is_image_based} onChange={(e) => setForm({ ...form, is_image_based: e.target.checked })} /> Image-based station
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5 }}>
                    Mins: <input type="number" className="input mono" style={{ width: 62, padding: '4px 8px' }} min="2" max="30" value={form.estimated_minutes} onChange={(e) => setForm({ ...form, estimated_minutes: e.target.value })} />
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <Save size={15} /> {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Station'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
