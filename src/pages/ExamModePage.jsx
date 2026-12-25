import React, { useState, useEffect, useRef } from 'react';
import { Timer, Play, ChevronRight, Pause, CheckCircle2, Award, Download, RotateCcw, AlertCircle, Maximize2 } from 'lucide-react';
import { api, formatDuration, downloadWithAuth } from '../api.js';
import ScoringModal from '../components/ScoringModal.jsx';
import ImageLightbox from '../components/ImageLightbox.jsx';

export default function ExamModePage({ stations = [], categories = [], rubrics = [], initialStationIds = null, onToast, onExamFinished }) {
  const [phase, setPhase] = useState(initialStationIds?.length ? 'setup' : 'setup'); // setup | running | review
  const [title, setTitle] = useState('FCPS Plastic Surgery Mock TOACS Circuit');
  const [selectedCats, setSelectedCats] = useState([]);
  const [numStations, setNumStations] = useState(4);
  const [minutesPerStation, setMinutesPerStation] = useState(7);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [imageOnly, setImageOnly] = useState(false);

  const [exam, setExam] = useState(null);
  const [queue, setQueue] = useState([]);
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(420);
  const [paused, setPaused] = useState(false);
  const [answersMap, setAnswersMap] = useState({}); // { stationId: { taskId: text } }
  const [durationsMap, setDurationsMap] = useState({});
  const [scoringStation, setScoringStation] = useState(null);
  const [scoredResults, setScoredResults] = useState({}); // { stationId: attempt }
  const [lightboxMedia, setLightboxMedia] = useState(null);
  const [pastExams, setPastExams] = useState([]);
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    api('/api/exams').then((d) => setPastExams(d.exams || [])).catch(() => {});
  }, [phase]);

  // Auto-launch if smart exam passed in
  useEffect(() => {
    if (initialStationIds && initialStationIds.length > 0 && phase === 'setup') {
      const picked = initialStationIds.map((id) => stations.find((s) => s.id === id)).filter(Boolean);
      if (picked.length) beginExam(picked, 'Smart Priority 4-Station Mock', 6, true);
    }
  }, [initialStationIds]);

  const toggleCat = (id) => {
    setSelectedCats((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const beginExam = async (pickedStations, examTitle = title, mins = minutesPerStation, autoAdv = autoAdvance) => {
    try {
      const data = await api('/api/exams', {
        method: 'POST',
        body: {
          title: examTitle,
          station_ids: pickedStations.map((s) => s.id),
          minutes_per_station: mins,
          auto_advance: autoAdv
        }
      });
      setExam(data.exam);
      setQueue(pickedStations);
      setIdx(0);
      setMinutesPerStation(mins);
      setAutoAdvance(autoAdv);
      setTimeLeft(mins * 60);
      setPaused(false);
      setAnswersMap({});
      setDurationsMap({});
      setScoredResults({});
      startTimeRef.current = Date.now();
      setPhase('running');
    } catch (err) {
      onToast(err.message, 'error');
    }
  };

  const handleStartConfigured = () => {
    let pool = stations.filter((s) => (selectedCats.length === 0 || selectedCats.includes(s.category_id)));
    if (imageOnly) pool = pool.filter((s) => s.is_image_based);
    if (pool.length === 0) return onToast('No stations match your selected filters.', 'error');
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(numStations, pool.length));
    beginExam(shuffled);
  };

  const advanceStation = async (forcedByTimer = false) => {
    const current = queue[idx];
    if (current) {
      const elapsed = Math.round((Date.now() - startTimeRef.current) / 1000);
      setDurationsMap((m) => ({ ...m, [current.id]: elapsed }));
    }
    if (idx + 1 < queue.length) {
      setIdx(idx + 1);
      setTimeLeft(minutesPerStation * 60);
      startTimeRef.current = Date.now();
      if (forcedByTimer) onToast('Time expired — automatically moved to next station.');
    } else {
      await finishExam();
    }
  };

  const finishExam = async () => {
    const current = queue[idx];
    if (current && durationsMap[current.id] === undefined) {
      const elapsed = Math.round((Date.now() - startTimeRef.current) / 1000);
      setDurationsMap((m) => ({ ...m, [current.id]: elapsed }));
    }
    if (exam) {
      await api(`/api/exams/${exam.id}`, { method: 'PATCH', body: { status: 'completed', current_index: queue.length } });
    }
    setPhase('review');
    onToast('Examination complete! Review model answers and grade each station.', 'success');
    onExamFinished?.();
  };

  // Live countdown timer
  useEffect(() => {
    if (phase !== 'running' || paused) return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (autoAdvance) {
            setTimeout(() => advanceStation(true), 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase, paused, idx, autoAdvance, queue.length]);

  // =================== SETUP VIEW ===================
  if (phase === 'setup') {
    const matchingCount = stations.filter(
      (s) => (selectedCats.length === 0 || selectedCats.includes(s.category_id)) && (!imageOnly || s.is_image_based)
    ).length;

    return (
      <div>
        <div className="page-header">
          <div>
            <h1>Timed TOACS Examination Mode</h1>
            <p>Simulate real postgraduate exam conditions: one station at a time, countdown timer, hidden model answers, written responses &amp; examiner marking.</p>
          </div>
        </div>

        <div className="grid-2">
          <div className="card" style={{ display: 'grid', gap: 16 }}>
            <div className="field">
              <label>Examination Session Title</label>
              <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div className="field">
              <label>Select Subspecialties (leave empty for mixed full syllabus)</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 4 }}>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`pill ${selectedCats.includes(c.id) ? 'active' : ''}`}
                    onClick={() => toggleCat(c.id)}
                  >
                    {c.code}. {c.name} ({c.station_count})
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-3" style={{ gap: 12 }}>
              <div className="field">
                <label>Stations in Circuit</label>
                <input className="input mono" type="number" min="1" max="15" value={numStations} onChange={(e) => setNumStations(Math.max(1, Math.min(15, Number(e.target.value))))} />
              </div>
              <div className="field">
                <label>Minutes / Station</label>
                <input className="input mono" type="number" min="1" max="20" value={minutesPerStation} onChange={(e) => setMinutesPerStation(Math.max(1, Math.min(20, Number(e.target.value))))} />
              </div>
              <div className="field" style={{ justifyContent: 'flex-end' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', paddingBottom: 9 }}>
                  <input type="checkbox" checked={autoAdvance} onChange={(e) => setAutoAdvance(e.target.checked)} /> Auto-advance on 00:00
                </label>
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
              <input type="checkbox" checked={imageOnly} onChange={(e) => setImageOnly(e.target.checked)} /> Image-based stations only
            </label>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border)' }}>
              <span className="text-sm muted">{matchingCount} matching stations available · Total time: {Math.min(numStations, matchingCount) * minutesPerStation} min</span>
              <button className="btn btn-primary btn-lg" onClick={handleStartConfigured} disabled={matchingCount === 0}>
                <Play size={16} /> Begin Examination
              </button>
            </div>
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 700 }}>Recent Mock Exams</h3>
            {pastExams.length === 0 ? (
              <p className="text-sm muted">No mock exam sessions recorded yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {pastExams.slice(0, 8).map((e) => {
                  const pct = e.total_possible > 0 ? Math.round((e.total_score / e.total_possible) * 100) : null;
                  return (
                    <div key={e.id} style={{ padding: '10px 12px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div>
                        <div className="fw-600 text-sm">{e.title}</div>
                        <div className="text-xs muted">{(e.started_at || '').slice(0, 10)} · {e.station_ids?.length || 0} stations · {e.minutes_per_station}m each</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {pct !== null && (
                          <span className={`badge mono ${pct >= 75 ? 'badge-emerald' : pct >= 60 ? 'badge-amber' : 'badge-crimson'}`}>{pct}%</span>
                        )}
                        <button className="btn btn-sm btn-secondary" title="Download Exam Report PDF" onClick={() => downloadWithAuth(`/api/export/pdf/exam/${e.id}`, `exam-${e.id.slice(0, 8)}.pdf`)}>
                          <Download size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =================== RUNNING VIEW ===================
  if (phase === 'running') {
    const st = queue[idx];
    const currentAnswers = answersMap[st.id] || {};
    const timerCls = timeLeft <= 30 ? 'critical' : timeLeft <= 90 ? 'warning' : '';
    const images = (st.media || []).filter((m) => m.media_type === 'image');

    return (
      <div>
        <div className="exam-sticky-bar">
          <div>
            <div className="text-xs muted fw-700" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {exam?.title} · Station {idx + 1} of {queue.length}
            </div>
            <div className="fw-700" style={{ fontSize: 15 }}>{st.category_code}. {st.category_name} — Model Answers Hidden</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className={`timer-display ${timerCls}`}>{formatDuration(timeLeft)}</div>
            <button className="btn btn-icon btn-secondary" onClick={() => setPaused((p) => !p)} title={paused ? 'Resume' : 'Pause'}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button className="btn btn-primary" onClick={() => advanceStation(false)}>
              {idx + 1 < queue.length ? <>Next Station <ChevronRight size={16} /></> : <>Finish &amp; Score <CheckCircle2 size={16} /></>}
            </button>
          </div>
        </div>

        <div className="case-banner">
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <span className="badge badge-neutral">Patient: {st.patient_age || '—'} {st.patient_gender || ''}</span>
            <span className="badge badge-accent">{st.difficulty}</span>
          </div>
          <h2 className="serif" style={{ fontSize: 25, margin: '0 0 10px' }}>{st.title}</h2>
          <p style={{ margin: '0 0 12px', fontSize: 14.75 }}>{st.scenario}</p>
          <div className={st.history ? 'grid-even-2' : ''} style={{ gap: 12, fontSize: 13.75 }}>
            {st.history && <div><strong>History:</strong> {st.history}</div>}
            <div><strong>Examination:</strong> {st.exam_findings || '—'}</div>
          </div>
          {st.investigations_text && <p className="text-sm" style={{ margin: '10px 0 0' }}><strong>Investigations:</strong> {st.investigations_text}</p>}

          {images.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 14 }}>
              {images.map((m) => (
                <div key={m.id} onClick={() => setLightboxMedia(m)} style={{ cursor: 'pointer', position: 'relative', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', background: '#F9FAFC' }}>
                  <img src={m.url || m.file_path} alt="Examination visual" style={{ maxHeight: 220, display: 'block' }} />
                  <span style={{ position: 'absolute', right: 8, bottom: 8, background: 'rgba(15,23,42,0.72)', color: '#fff', borderRadius: 5, padding: '2px 6px', fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Maximize2 size={10} /> Inspect
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <h3 style={{ margin: '18px 0 12px', fontSize: 17 }}>Written Candidate Responses</h3>
        {(st.tasks || []).map((t, i) => (
          <div key={t.id} className="task-item">
            <div className="task-header" style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span className="task-num">{i + 1}</span>
                <span className="fw-600" style={{ fontSize: 14.5 }}>{t.question}</span>
              </div>
              <span className="badge badge-neutral mono">{t.marks} marks</span>
            </div>
            <textarea
              className="textarea"
              placeholder="Type your structured exam response here (bullet points encouraged)…"
              value={currentAnswers[t.id] || ''}
              onChange={(e) => setAnswersMap((prev) => ({
                ...prev,
                [st.id]: { ...(prev[st.id] || {}), [t.id]: e.target.value }
              }))}
            />
          </div>
        ))}

        {lightboxMedia && <ImageLightbox media={lightboxMedia} hideCaption onClose={() => setLightboxMedia(null)} />}
      </div>
    );
  }

  // =================== REVIEW & SCORING VIEW ===================
  const totalScored = Object.values(scoredResults).reduce((s, r) => s + r.marks_obtained, 0);
  const totalPossible = Object.values(scoredResults).reduce((s, r) => s + r.total_marks, 0);
  const overallPct = totalPossible > 0 ? Math.round((totalScored / totalPossible) * 100) : null;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Exam Results &amp; Examiner Marking</h1>
          <p>{exam?.title} · Compare your written responses against model answers and score each station.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {exam && (
            <button className="btn btn-secondary" onClick={() => downloadWithAuth(`/api/export/pdf/exam/${exam.id}`, `exam-report-${exam.id.slice(0, 8)}.pdf`)}>
              <Download size={15} /> Export PDF Report
            </button>
          )}
          <button className="btn btn-primary" onClick={() => setPhase('setup')}>
            <RotateCcw size={15} /> New Mock Exam
          </button>
        </div>
      </div>

      {overallPct !== null && (
        <div className="card" style={{ marginBottom: 18, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, background: 'var(--accent-soft)', borderColor: 'transparent' }}>
          <div>
            <div className="text-xs fw-700" style={{ color: 'var(--accent-text)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Overall Scored Result</div>
            <div className="mono fw-700" style={{ fontSize: 30, color: 'var(--accent-text)' }}>{totalScored.toFixed(1).replace(/\.0$/, '')} / {totalPossible} ({overallPct}%)</div>
          </div>
          <span className={`badge ${overallPct >= 75 ? 'badge-emerald' : overallPct >= 60 ? 'badge-amber' : 'badge-crimson'}`} style={{ fontSize: 13, padding: '6px 14px' }}>
            {Object.keys(scoredResults).length} of {queue.length} stations graded
          </span>
        </div>
      )}

      <div style={{ display: 'grid', gap: 16 }}>
        {queue.map((st, i) => {
          const res = scoredResults[st.id];
          const userAns = answersMap[st.id] || {};
          return (
            <div key={st.id} className="card">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div>
                  <span className="badge badge-blue">Station {i + 1} · {st.category_name}</span>
                  <h3 className="serif" style={{ margin: '6px 0 0', fontSize: 20 }}>{st.title}</h3>
                </div>
                {res ? (
                  <span className={`badge mono ${res.percentage >= 75 ? 'badge-emerald' : res.percentage >= 60 ? 'badge-amber' : 'badge-crimson'}`} style={{ fontSize: 13, padding: '5px 12px' }}>
                    <CheckCircle2 size={13} /> {res.marks_obtained}/{res.total_marks} ({Math.round(res.percentage)}%)
                  </span>
                ) : (
                  <button className="btn btn-primary btn-sm" onClick={() => setScoringStation(st)}>
                    <Award size={14} /> Grade Station
                  </button>
                )}
              </div>

              <div className="grid-even-2" style={{ gap: 14 }}>
                <div className="model-section" style={{ marginBottom: 0 }}>
                  <h4>Your Written Responses</h4>
                  {(st.tasks || []).map((t, ti) => (
                    <div key={t.id} style={{ marginBottom: 8 }}>
                      <div className="text-xs fw-700 muted">{ti + 1}. {t.question}</div>
                      <div className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{userAns[t.id] || <em className="muted">(No written response entered)</em>}</div>
                    </div>
                  ))}
                </div>

                <div className="model-section" style={{ marginBottom: 0, background: 'var(--accent-soft)' }}>
                  <h4>Model Answer Highlights</h4>
                  <p className="text-sm" style={{ margin: '0 0 8px' }}><strong>Diagnosis:</strong> {st.model_answer?.diagnosis}</p>
                  {st.model_answer?.classification && <p className="text-sm" style={{ margin: '0 0 8px' }}><strong>Classification:</strong> {st.model_answer.classification}</p>}
                  {st.model_answer?.examiner_points?.length > 0 && (
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {st.model_answer.examiner_points.slice(0, 4).map((p, pi) => <li key={pi}>{p}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {scoringStation && (
        <ScoringModal
          station={scoringStation}
          rubrics={rubrics}
          mode="exam"
          examSessionId={exam?.id || null}
          responses={answersMap[scoringStation.id] || {}}
          durationSeconds={durationsMap[scoringStation.id] || 0}
          onClose={() => setScoringStation(null)}
          onSaved={(attempt) => {
            setScoredResults((prev) => ({ ...prev, [scoringStation.id]: attempt }));
            setScoringStation(null);
            onToast(`Station graded: ${attempt.marks_obtained}/${attempt.total_marks} (${Math.round(attempt.percentage)}%)`, 'success');
            onExamFinished?.();
          }}
        />
      )}
    </div>
  );
}
