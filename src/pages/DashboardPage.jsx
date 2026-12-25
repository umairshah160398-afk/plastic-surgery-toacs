import React from 'react';
import {
  BookOpen, CheckCircle2, Clock, Star, AlertTriangle, TrendingUp,
  Zap, Timer, Image as ImageIcon, Download, ArrowRight, Flame, Sparkles
} from 'lucide-react';
import { DailyActivityChart, SubspecialtyBars, DomainBars } from '../components/Charts.jsx';
import { formatRelativeDate, downloadWithAuth } from '../api.js';

export default function DashboardPage({ dashboard, user, onNavigate, onOpenStation, onStartSmartExam }) {
  if (!dashboard) return <div className="muted" style={{ padding: 40 }}>Loading dashboard analytics…</div>;
  const { summary, categoryPerformance, weakTopics, smartQueue, recentAttempts, dailyProgress, domainPerformance } = dashboard;
  const goalPct = Math.min(100, Math.round(((summary.todayCount || 0) / (summary.dailyGoal || 3)) * 100));

  const rawParts = (user?.name || 'Trainee').trim().split(/\s+/);
  const greetingName = /^(dr\.?|prof\.?)$/i.test(rawParts[0]) && rawParts[1]
    ? `${rawParts[0]} ${rawParts[1]}`
    : rawParts[0];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Welcome back, {greetingName}</h1>
          <p>{user?.exam_session || 'FCPS Plastic Surgery TOACS'} · {user?.hospital || 'Postgraduate Examination Preparation'}</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button className="btn btn-secondary" onClick={() => downloadWithAuth('/api/export/pdf/report', 'TOACS-Progress-Report.pdf')}>
            <Download size={15} /> Progress PDF
          </button>
          <button className="btn btn-secondary" onClick={() => onNavigate('rapid')}>
            <Zap size={15} /> Rapid Revision ({summary.rapidDue})
          </button>
          <button className="btn btn-primary" onClick={() => onNavigate('exam')}>
            <Timer size={15} /> Start Timed Exam
          </button>
        </div>
      </div>

      {/* Primary KPI Strip */}
      <div className="grid-kpi">
        <div className="kpi-card" onClick={() => onNavigate('stations')} style={{ cursor: 'pointer' }}>
          <div className="kpi-head"><span>Total Cases</span><BookOpen size={15} /></div>
          <div className="kpi-value">{summary.totalCases}</div>
          <div className="kpi-sub">{summary.imageCases} image-based stations</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-head"><span>Completed</span><CheckCircle2 size={15} style={{ color: 'var(--emerald)' }} /></div>
          <div className="kpi-value" style={{ color: 'var(--emerald)' }}>{summary.completedCases}</div>
          <div className="kpi-sub">{summary.totalAttempts} total attempts logged</div>
        </div>
        <div className="kpi-card" onClick={() => onNavigate('stations')} style={{ cursor: 'pointer' }}>
          <div className="kpi-head"><span>Remaining</span><Clock size={15} /></div>
          <div className="kpi-value">{summary.remainingCases}</div>
          <div className="kpi-sub">{summary.totalCases ? Math.round((summary.completedCases / summary.totalCases) * 100) : 0}% syllabus covered</div>
        </div>
        <div className="kpi-card" onClick={() => onNavigate('stations', { favourite: true })} style={{ cursor: 'pointer' }}>
          <div className="kpi-head"><span>Favourites</span><Star size={15} style={{ color: 'var(--amber)' }} /></div>
          <div className="kpi-value">{summary.favouriteCases}</div>
          <div className="kpi-sub">Bookmarked stations</div>
        </div>
        <div className="kpi-card" onClick={() => onNavigate('stations', { weak: true })} style={{ cursor: 'pointer' }}>
          <div className="kpi-head"><span>Weak Topics</span><AlertTriangle size={15} style={{ color: 'var(--crimson)' }} /></div>
          <div className="kpi-value" style={{ color: summary.weakCount > 0 ? 'var(--crimson)' : 'var(--emerald)' }}>{summary.weakCount}</div>
          <div className="kpi-sub">Score &lt;70% or mistakes</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-head"><span>Overall Score</span><TrendingUp size={15} style={{ color: 'var(--accent-text)' }} /></div>
          <div className="kpi-value" style={{ color: 'var(--accent-text)' }}>{summary.overallScore}%</div>
          <div className="kpi-sub">Mean across all rubrics</div>
        </div>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid-2" style={{ marginBottom: 18 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Performance by Subspecialty</h3>
              <span className="text-xs muted">Click any category to filter matching TOACS stations</span>
            </div>
            <button className="btn btn-sm btn-ghost" onClick={() => onNavigate('stations')}>View all <ArrowRight size={13} /></button>
          </div>
          <SubspecialtyBars
            categories={categoryPerformance}
            onSelect={(catId) => onNavigate('stations', { category: catId })}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Daily Revision Goal */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Flame size={17} style={{ color: 'var(--amber)' }} />
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Daily Revision Progress</h3>
              </div>
              <span className="badge badge-accent mono">{summary.todayCount} / {summary.dailyGoal} today</span>
            </div>
            <div className="progress-track" style={{ marginBottom: 8 }}>
              <div className={`progress-fill ${goalPct >= 100 ? 'emerald' : ''}`} style={{ width: `${goalPct}%` }} />
            </div>
            <span className="text-xs muted">14-day practice &amp; drill activity</span>
            <DailyActivityChart data={dailyProgress} />
          </div>

          {/* Quick Study Actions */}
          <div className="card" style={{ background: 'var(--accent-soft)', borderColor: 'transparent' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Sparkles size={16} style={{ color: 'var(--accent-text)' }} />
              <strong style={{ color: 'var(--accent-text)', fontSize: 14 }}>Intelligent Revision Engine</strong>
            </div>
            <p className="text-sm" style={{ margin: '0 0 12px', color: 'var(--text-secondary)' }}>
              Automatically prioritises low-scoring stations, repeated errors, and overdue spaced-review cases for your next mock circuit.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button className="btn btn-sm btn-primary" onClick={onStartSmartExam}>
                <Timer size={14} /> Run Smart 4-Station Mock
              </button>
              <button className="btn btn-sm btn-secondary" onClick={() => onNavigate('images')}>
                <ImageIcon size={14} /> Image-Based TOACS
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Panel Summary */}
      <div className="grid-2" style={{ marginBottom: 18 }}>
        {/* Smart Revision Queue & Weak Topics */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Smart Revision Queue (Priority Order)</h3>
            <span className="text-xs muted">{weakTopics.length} flagged weak</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {smartQueue.map((item) => {
              const isWeak = item.reason.toLowerCase().includes('weak');
              return (
                <div
                  key={item.stationId}
                  onClick={() => onOpenStation(item.stationId)}
                  style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10,
                    padding: '10px 12px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer', transition: 'background 0.14s'
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div className="fw-600 text-sm" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      <span className="mono muted" style={{ marginRight: 6 }}>{item.categoryCode}.</span>
                      {item.title}
                    </div>
                    <div className="text-xs muted">{item.subtopic}</div>
                  </div>
                  <span className={`badge ${isWeak ? 'badge-crimson' : 'badge-neutral'}`} style={{ flexShrink: 0 }}>
                    {item.reason}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Examiner Domain Breakdown */}
        <div className="card">
          <h3 style={{ margin: '0 0 4px', fontSize: 16, fontWeight: 700 }}>Examiner Domain Mastery</h3>
          <p className="text-xs muted" style={{ margin: '0 0 14px' }}>Aggregated across your completed self-assessments</p>
          <DomainBars domains={domainPerformance} />
        </div>
      </div>

      {/* Recently Attempted Stations */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Recently Attempted Stations</h3>
          <button className="btn btn-sm btn-ghost" onClick={() => onNavigate('performance')}>Full History <ArrowRight size={13} /></button>
        </div>
        {recentAttempts.length === 0 ? (
          <div className="muted text-sm" style={{ padding: '18px 0' }}>No completed stations yet. Open any station or launch a timed mock exam to start tracking.</div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Station</th>
                  <th>Subspecialty</th>
                  <th>Mode</th>
                  <th>Score</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentAttempts.map((a) => {
                  const pct = Math.round(a.percentage);
                  return (
                    <tr key={a.id} onClick={() => onOpenStation(a.station_id)} style={{ cursor: 'pointer' }}>
                      <td className="fw-600">{a.station_title}</td>
                      <td><span className="badge badge-neutral">{a.category_code}. {a.category_name}</span></td>
                      <td><span className="text-xs muted" style={{ textTransform: 'capitalize' }}>{a.mode}</span></td>
                      <td>
                        <span className={`badge mono ${pct >= 75 ? 'badge-emerald' : pct >= 60 ? 'badge-amber' : 'badge-crimson'}`}>
                          {a.marks_obtained}/{a.total_marks} ({pct}%)
                        </span>
                      </td>
                      <td className="text-xs muted">{formatRelativeDate(a.completed_at)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
