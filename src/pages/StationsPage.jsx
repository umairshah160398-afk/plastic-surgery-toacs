import React, { useMemo } from 'react';
import { Star, Image as ImageIcon, Clock, Plus, CheckCircle2, AlertTriangle, Search } from 'lucide-react';

export default function StationsPage({
  stations = [], categories = [], filters, setFilters,
  onOpenStation, onToggleFav, onCreateCase
}) {
  const activeCat = categories.find((c) => c.id === filters.category);

  const filtered = useMemo(() => {
    const q = (filters.search || '').trim().toLowerCase();
    return stations.filter((s) => {
      if (filters.category && filters.category !== 'all' && s.category_id !== filters.category) return false;
      if (filters.imageOnly && !s.is_image_based && !s.media?.some((m) => m.media_type === 'image')) return false;
      if (filters.favourite && !s.user_state?.is_favourite) return false;
      if (filters.weak && !(s.user_state?.last_score_pct !== null && s.user_state?.last_score_pct < 70) && !(s.user_state?.incorrect_count > 0)) return false;
      if (filters.difficulty && filters.difficulty !== 'all' && s.difficulty !== filters.difficulty) return false;
      if (filters.provenance && filters.provenance !== 'all' && s.provenance !== filters.provenance) return false;
      if (q) {
        const hay = [
          s.title, s.diagnosis_name, s.procedure_name, s.anatomical_region, s.subtopic,
          s.category_name, s.presenting_complaint, s.scenario, (s.tags || []).join(' ')
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [stations, filters]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>{activeCat ? `${activeCat.code}. ${activeCat.name}` : 'TOACS Station Bank'}</h1>
          <p>
            {activeCat
              ? activeCat.description
              : `Showing ${filtered.length} of ${stations.length} postgraduate Plastic Surgery stations across ${categories.length} subspecialties.`}
          </p>
        </div>
        <button className="btn btn-primary" onClick={onCreateCase}>
          <Plus size={16} /> Add Custom Case
        </button>
      </div>

      {/* Category Pills */}
      <div className="filter-bar">
        <button className={`pill ${filters.category === 'all' ? 'active' : ''}`} onClick={() => setFilters({ ...filters, category: 'all' })}>
          All ({stations.length})
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            className={`pill ${filters.category === c.id ? 'active' : ''}`}
            onClick={() => setFilters({ ...filters, category: c.id })}
          >
            {c.code}. {c.name} ({c.station_count})
          </button>
        ))}
      </div>

      {/* Secondary Filters */}
      <div className="card" style={{ padding: '12px 14px', marginBottom: 18, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 220px', minWidth: 200 }}>
          <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="input"
            style={{ paddingLeft: 32, height: 36 }}
            placeholder="Filter by diagnosis, procedure, region, or keyword…"
            value={filters.search || ''}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>
        <select className="select" style={{ width: 'auto', height: 36, padding: '0 10px' }} value={filters.difficulty || 'all'} onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}>
          <option value="all">All Levels</option>
          <option value="Core FCPS">Core FCPS</option>
          <option value="High-Yield FCPS">High-Yield FCPS</option>
          <option value="Advanced Viva">Advanced Viva</option>
        </select>
        <select className="select" style={{ width: 'auto', height: 36, padding: '0 10px' }} value={filters.provenance || 'all'} onChange={(e) => setFilters({ ...filters, provenance: e.target.value })}>
          <option value="all">All Sources</option>
          <option value="AI-Generated Practice Case">AI Practice Cases</option>
          <option value="Verified Teaching Material">Verified Material</option>
          <option value="User-Added Case">User-Added Cases</option>
        </select>
        <button className={`pill ${filters.imageOnly ? 'active' : ''}`} onClick={() => setFilters({ ...filters, imageOnly: !filters.imageOnly })}>
          <ImageIcon size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} /> Image-Based
        </button>
        <button className={`pill ${filters.favourite ? 'active' : ''}`} onClick={() => setFilters({ ...filters, favourite: !filters.favourite })}>
          <Star size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} /> Favourites
        </button>
        <button className={`pill ${filters.weak ? 'active' : ''}`} onClick={() => setFilters({ ...filters, weak: !filters.weak })}>
          <AlertTriangle size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} /> Weak
        </button>
      </div>

      {/* Subtopics Chips when viewing single category */}
      {activeCat?.subtopics?.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          {activeCat.subtopics.map((st) => (
            <button
              key={st}
              className="badge badge-neutral"
              style={{ border: '1px solid var(--border)', cursor: 'pointer', padding: '4px 10px' }}
              onClick={() => setFilters({ ...filters, search: filters.search === st ? '' : st })}
            >
              {st}
            </button>
          ))}
        </div>
      )}

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          <p className="muted" style={{ marginBottom: 12 }}>No TOACS stations matched your current filters.</p>
          <button className="btn btn-secondary" onClick={() => setFilters({ category: 'all', search: '', imageOnly: false, favourite: false, weak: false, difficulty: 'all', provenance: 'all' })}>
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid-cards">
          {filtered.map((s) => {
            const firstImg = s.media?.find((m) => m.media_type === 'image');
            const st = s.user_state || {};
            const score = st.last_score_pct;
            return (
              <div key={s.id} className="card card-interactive station-card" onClick={() => onOpenStation(s.id)}>
                <div className="station-card-top">
                  <span className="badge badge-blue">{s.category_code}. {s.category_name}</span>
                  <button
                    className="btn btn-icon btn-ghost"
                    style={{ width: 30, minHeight: 30 }}
                    title={st.is_favourite ? 'Remove bookmark' : 'Bookmark station'}
                    onClick={(e) => { e.stopPropagation(); onToggleFav(s); }}
                  >
                    <Star size={16} fill={st.is_favourite ? '#D97706' : 'none'} color={st.is_favourite ? '#D97706' : 'var(--text-muted)'} />
                  </button>
                </div>

                {firstImg && (
                  <img className="station-card-thumb" src={firstImg.url || firstImg.file_path} alt={firstImg.title} loading="lazy" />
                )}

                <div>
                  <h3 className="station-card-title">{s.title}</h3>
                  <p className="text-sm muted" style={{ margin: '6px 0 0', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {s.presenting_complaint || s.scenario}
                  </p>
                </div>

                <div className="station-meta-row">
                  <span className="badge badge-neutral">{s.difficulty}</span>
                  {s.is_image_based && <span className="badge badge-accent"><ImageIcon size={11} /> Diagram/Image</span>}
                  {s.provenance !== 'AI-Generated Practice Case' && <span className="badge badge-emerald">{s.provenance}</span>}
                </div>

                <div className="station-card-footer">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Clock size={13} /> {s.estimated_minutes} min · {s.tasks?.length || 0} tasks
                  </span>
                  {score !== null && score !== undefined ? (
                    <span className={`badge mono ${score >= 75 ? 'badge-emerald' : score >= 60 ? 'badge-amber' : 'badge-crimson'}`}>
                      <CheckCircle2 size={11} /> {Math.round(score)}%
                    </span>
                  ) : (
                    <span className="text-xs muted">Unattempted</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
