import React, { useEffect, useState } from 'react';
import { Download, AlertTriangle, Star, ArrowRight } from 'lucide-react';
import { api, downloadWithAuth } from '../api.js';
import { SubspecialtyBars, DomainBars } from '../components/Charts.jsx';

export default function PerformancePage({ dashboard, stations = [], onOpenStation }) {
  const [attempts, setAttempts] = useState([]);
  useEffect(() => {
    api('/api/attempts').then((d) => setAttempts(d.attempts || [])).catch(() => {});
  }, []);

  const favStations = stations.filter((s) => s.user_state?.is_favourite);
  const repeatedMistakes = stations.filter((s) => (s.user_state?.repeated_mistake_count || 0) > 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Performance &amp; Weak-Area Analytics</h1>
          <p>Longitudinal tracking of completed stations, repeated mistakes, bookmarks, and examiner domain mastery.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary" onClick={() => downloadWithAuth('/api/export/excel', 'Plastic-Surgery-TOACS-Export.xlsx')}>
            <Download size={15} /> Export Excel (.xlsx)
          </button>
          <button className="btn btn-primary" onClick={() => downloadWithAuth('/api/export/pdf/report', 'TOACS-Progress-Report.pdf')}>
            <Download size={15} /> Export Progress PDF
          </button>
        </div>
      </div>

      <div className="grid-even-2" style={{ marginBottom: 18 }}>
        <div className="card">
          <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>Subspecialty Breakdown</h3>
          <SubspecialtyBars categories={dashboard?.categoryPerformance || []} />
        </div>
        <div className="card">
          <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>Examiner Rubric Domain Strengths</h3>
          <DomainBars domains={dashboard?.domainPerformance || []} />
        </div>
      </div>

      <div className="grid-even-2" style={{ marginBottom: 18 }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <AlertTriangle size={16} style={{ color: 'var(--crimson)' }} />
            <h3 style={{ margin: 0, fontSize: 16 }}>Repeated Mistakes &amp; Priority Weak Stations</h3>
          </div>
          {repeatedMistakes.length === 0 && (!dashboard?.weakTopics?.length) ? (
            <p className="text-sm muted">No weak stations flagged yet.</p>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              {(dashboard?.weakTopics || []).map((w) => (
                <div key={w.stationId} onClick={() => onOpenStation(w.stationId)} style={{ padding: '10px 12px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                  <div>
                    <div className="fw-600 text-sm">{w.title}</div>
                    <div className="text-xs muted">{w.categoryName} · {w.incorrectCount} low score(s)</div>
                  </div>
                  <span className="badge badge-crimson mono">{w.lastScore ?? '—'}%</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <Star size={16} style={{ color: 'var(--amber)' }} />
            <h3 style={{ margin: 0, fontSize: 16 }}>Favourite / Bookmarked Stations ({favStations.length})</h3>
          </div>
          {favStations.length === 0 ? (
            <p className="text-sm muted">Bookmark stations while studying to build your quick-revision list.</p>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              {favStations.map((s) => (
                <div key={s.id} onClick={() => onOpenStation(s.id)} style={{ padding: '10px 12px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                  <div>
                    <div className="fw-600 text-sm">{s.title}</div>
                    <div className="text-xs muted">{s.category_code}. {s.category_name} · {s.subtopic}</div>
                  </div>
                  <ArrowRight size={14} className="muted" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>Complete Attempt History ({attempts.length})</h3>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Station</th>
                <th>Mode</th>
                <th>Score</th>
                <th>Missed Key Points</th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((a) => (
                <tr key={a.id} onClick={() => onOpenStation(a.station_id)} style={{ cursor: 'pointer' }}>
                  <td className="mono text-xs muted">{(a.completed_at || '').slice(0, 10)}</td>
                  <td className="fw-600">{a.station_title}</td>
                  <td className="text-xs" style={{ textTransform: 'capitalize' }}>{a.mode}</td>
                  <td>
                    <span className={`badge mono ${a.percentage >= 75 ? 'badge-emerald' : a.percentage >= 60 ? 'badge-amber' : 'badge-crimson'}`}>
                      {a.marks_obtained}/{a.total_marks} ({Math.round(a.percentage)}%)
                    </span>
                  </td>
                  <td className="text-xs secondary">{(a.missed_points || []).join('; ') || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
