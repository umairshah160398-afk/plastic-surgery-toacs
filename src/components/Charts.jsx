import React from 'react';

export function DailyActivityChart({ data = [] }) {
  const maxCount = Math.max(3, ...data.map((d) => d.count || 0));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${data.length || 1}, 1fr)`, gap: 6, alignItems: 'end', height: 140, paddingTop: 12 }}>
        {data.map((d) => {
          const pct = Math.max(d.count > 0 ? 14 : 4, Math.round(((d.count || 0) / maxCount) * 100));
          return (
            <div key={d.date} title={`${d.date}: ${d.count} session(s)${d.avgScore !== null ? ` · Avg ${d.avgScore}%` : ''}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: 6 }}>
              {d.count > 0 && (
                <span className="mono" style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--accent-text)' }}>{d.count}</span>
              )}
              <div
                style={{
                  width: '100%',
                  maxWidth: 28,
                  height: `${pct}%`,
                  borderRadius: '5px 5px 2px 2px',
                  background: d.count > 0 ? 'var(--accent)' : 'var(--bg-subtle)',
                  opacity: d.count > 0 ? (d.avgScore !== null && d.avgScore < 60 ? 0.6 : 1) : 0.75,
                  transition: 'height 0.35s ease'
                }}
              />
            </div>
          );
        })}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${data.length || 1}, 1fr)`, gap: 6 }}>
        {data.map((d, idx) => (
          <span key={d.date} className="mono muted" style={{ fontSize: 9.5, textAlign: 'center' }}>
            {idx % 2 === 1 || idx === data.length - 1 ? d.label : ''}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SubspecialtyBars({ categories = [], onSelect }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {categories.map((cat) => {
        const score = cat.avgScore;
        const completionPct = cat.total > 0 ? Math.round((cat.completed / cat.total) * 100) : 0;
        const barClass = score === null ? '' : score >= 75 ? 'emerald' : score >= 60 ? 'amber' : 'crimson';
        return (
          <div
            key={cat.id}
            onClick={() => onSelect && onSelect(cat.id)}
            style={{ cursor: onSelect ? 'pointer' : 'default', padding: '4px 6px', borderRadius: 'var(--radius-sm)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5, gap: 8 }}>
              <span style={{ fontSize: 13.25, fontWeight: 600 }}>
                <span className="mono muted" style={{ marginRight: 6 }}>{cat.code}.</span>
                {cat.name}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12 }}>
                <span className="muted mono">{cat.completed}/{cat.total} done</span>
                <span className="mono fw-700" style={{ minWidth: 42, textAlign: 'right', color: score === null ? 'var(--text-muted)' : score >= 75 ? 'var(--emerald)' : score >= 60 ? 'var(--amber)' : 'var(--crimson)' }}>
                  {score !== null ? `${score}%` : '—'}
                </span>
              </div>
            </div>
            <div className="progress-track">
              <div className={`progress-fill ${barClass}`} style={{ width: `${score !== null ? score : completionPct}%`, opacity: score !== null ? 1 : 0.35 }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function DomainBars({ domains = [] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
      {domains.map((d) => {
        const cls = d.pct === null ? '' : d.pct >= 75 ? 'emerald' : d.pct >= 60 ? 'amber' : 'crimson';
        return (
          <div key={d.key}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.75, marginBottom: 4 }}>
              <span className="fw-600">{d.label}</span>
              <span className="mono fw-600" style={{ color: d.pct === null ? 'var(--text-muted)' : d.pct >= 75 ? 'var(--emerald)' : d.pct >= 60 ? 'var(--amber)' : 'var(--crimson)' }}>
                {d.pct !== null ? `${d.pct}%` : 'No data'}
              </span>
            </div>
            <div className="progress-track">
              <div className={`progress-fill ${cls}`} style={{ width: `${d.pct ?? 0}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
