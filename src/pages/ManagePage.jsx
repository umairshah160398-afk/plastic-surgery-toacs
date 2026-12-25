import React, { useState, useRef } from 'react';
import {
  Plus, Download, Upload, FolderPlus, Trash2, Award, Database,
  FileSpreadsheet, FileText, User, Save, Smartphone
} from 'lucide-react';
import { api, downloadWithAuth } from '../api.js';
import LundBrowderTool from '../components/LundBrowderTool.jsx';

export default function ManagePage({
  user, categories = [], rubrics = [], onCreateCase, onOpenRubrics, onReloadAll, onUserUpdated, onToast
}) {
  const [catName, setCatName] = useState('');
  const [catCode, setCatCode] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catSubtopics, setCatSubtopics] = useState('');
  const [restoreMode, setRestoreMode] = useState('merge');
  const [profile, setProfile] = useState({
    name: user?.name || '', hospital: user?.hospital || '',
    exam_session: user?.exam_session || '', daily_goal: user?.daily_goal || 3
  });
  const backupRef = useRef(null);

  const addCategory = async (e) => {
    e.preventDefault();
    if (!catName.trim()) return;
    try {
      await api('/api/categories', {
        method: 'POST',
        body: { name: catName, code: catCode, description: catDesc, subtopics: catSubtopics }
      });
      setCatName(''); setCatCode(''); setCatDesc(''); setCatSubtopics('');
      onToast('Custom category created', 'success');
      onReloadAll();
    } catch (err) {
      onToast(err.message, 'error');
    }
  };

  const delCategory = async (id) => {
    if (!confirm('Delete this custom category?')) return;
    try {
      await api(`/api/categories/${id}`, { method: 'DELETE' });
      onToast('Category deleted');
      onReloadAll();
    } catch (err) {
      onToast(err.message, 'error');
    }
  };

  const handleRestore = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const payload = JSON.parse(text);
      const res = await api('/api/import/backup', { method: 'POST', body: { payload, mode: restoreMode } });
      onToast(`Restored ${res.imported.stations} stations & ${res.imported.categories} categories`, 'success');
      onReloadAll();
    } catch (err) {
      onToast(`Restore failed: ${err.message}`, 'error');
    } finally {
      if (backupRef.current) backupRef.current.value = '';
    }
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await api('/api/auth/me', { method: 'PATCH', body: profile });
      onUserUpdated(res.user);
      onToast('Trainee profile updated', 'success');
    } catch (err) {
      onToast(err.message, 'error');
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Case Management, Backup &amp; Tools</h1>
          <p>Expand your personal FCPS station bank with hundreds of custom cases, rubrics, backups, and exports.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary" onClick={onOpenRubrics}><Award size={15} /> Custom Rubrics ({rubrics.length})</button>
          <button className="btn btn-primary" onClick={onCreateCase}><Plus size={15} /> Add New Station</button>
        </div>
      </div>

      {/* Exports & Backup */}
      <div className="card" style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Database size={18} style={{ color: 'var(--accent-text)' }} />
          <h3 style={{ margin: 0, fontSize: 16 }}>Data Backup, Restoration &amp; Exports</h3>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <button className="btn btn-secondary" onClick={() => downloadWithAuth('/api/export/backup', 'plastic-toacs-backup.json')}>
            <Download size={15} /> Download JSON Backup
          </button>
          <button className="btn btn-secondary" onClick={() => downloadWithAuth('/api/export/excel', 'Plastic-Surgery-TOACS-Export.xlsx')}>
            <FileSpreadsheet size={15} /> Export Excel (.xlsx)
          </button>
          <button className="btn btn-secondary" onClick={() => downloadWithAuth('/api/export/pdf/report', 'TOACS-Progress-Report.pdf')}>
            <FileText size={15} /> Export Progress PDF
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 'auto', flexWrap: 'wrap' }}>
            <select className="select" style={{ width: 'auto', height: 38 }} value={restoreMode} onChange={(e) => setRestoreMode(e.target.value)}>
              <option value="merge">Merge backup</option>
              <option value="replace">Replace personal progress</option>
            </select>
            <input ref={backupRef} type="file" accept="application/json" style={{ display: 'none' }} onChange={handleRestore} />
            <button className="btn btn-primary" onClick={() => backupRef.current?.click()}>
              <Upload size={15} /> Restore Backup JSON
            </button>
          </div>
        </div>
      </div>

      <div className="grid-even-2" style={{ marginBottom: 18 }}>
        {/* Custom Categories */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <FolderPlus size={18} style={{ color: 'var(--accent-text)' }} />
            <h3 style={{ margin: 0, fontSize: 16 }}>Categories &amp; Custom Subspecialties</h3>
          </div>
          <form onSubmit={addCategory} style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 84px', gap: 8 }}>
              <input className="input" placeholder="e.g. Microsurgery & Supermicrosurgery" value={catName} onChange={(e) => setCatName(e.target.value)} required />
              <input className="input mono" placeholder="Code (I)" value={catCode} onChange={(e) => setCatCode(e.target.value)} />
            </div>
            <input className="input" placeholder="Short description (optional)" value={catDesc} onChange={(e) => setCatDesc(e.target.value)} />
            <input className="input" placeholder="Subtopics comma-separated (optional)" value={catSubtopics} onChange={(e) => setCatSubtopics(e.target.value)} />
            <button type="submit" className="btn btn-secondary" style={{ width: 'fit-content' }}><Plus size={14} /> Add Custom Category</button>
          </form>

          <div style={{ display: 'grid', gap: 6 }}>
            {categories.map((c) => (
              <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
                <div>
                  <span className="fw-600 text-sm">{c.code}. {c.name}</span>
                  <span className="text-xs muted" style={{ marginLeft: 8 }}>{c.station_count} cases</span>
                </div>
                {c.is_custom ? (
                  <button className="btn btn-icon btn-ghost" style={{ width: 28, minHeight: 28, color: 'var(--crimson)' }} onClick={() => delCategory(c.id)}><Trash2 size={13} /></button>
                ) : (
                  <span className="badge badge-neutral" style={{ fontSize: 10 }}>Core</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Profile & Android PWA */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <User size={18} style={{ color: 'var(--accent-text)' }} />
              <h3 style={{ margin: 0, fontSize: 16 }}>Trainee Profile &amp; Daily Target</h3>
            </div>
            <form onSubmit={saveProfile} style={{ display: 'grid', gap: 11 }}>
              <div className="field"><label>Full Name</label><input className="input" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></div>
              <div className="field"><label>Hospital / Training Unit</label><input className="input" value={profile.hospital} onChange={(e) => setProfile({ ...profile, hospital: e.target.value })} /></div>
              <div className="grid-even-2" style={{ gap: 10 }}>
                <div className="field"><label>FCPS Exam Session</label><input className="input" value={profile.exam_session} onChange={(e) => setProfile({ ...profile, exam_session: e.target.value })} /></div>
                <div className="field"><label>Daily Station Goal</label><input className="input mono" type="number" min="1" max="20" value={profile.daily_goal} onChange={(e) => setProfile({ ...profile, daily_goal: Number(e.target.value) })} /></div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}><Save size={14} /> Save Profile</button>
            </form>
          </div>

          <div className="card" style={{ background: 'var(--accent-soft)', borderColor: 'transparent' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <Smartphone size={17} style={{ color: 'var(--accent-text)' }} />
              <strong style={{ color: 'var(--accent-text)', fontSize: 14.5 }}>Install on Android Phone / Tablet (PWA)</strong>
            </div>
            <p className="text-sm secondary" style={{ margin: 0 }}>
              This app includes a Web App Manifest, Service Worker offline cache, and mobile bottom navigation. Open in Chrome on Android and tap <strong>"Add to Home screen" / "Install app"</strong> for full-screen native-feel study.
            </p>
          </div>
        </div>
      </div>

      {/* Standalone TBSA Calculator Tool */}
      <LundBrowderTool />
    </div>
  );
}
