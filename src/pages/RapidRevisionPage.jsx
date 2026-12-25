import React, { useState, useEffect } from 'react';
import { Zap, Eye, CheckCircle2, RotateCcw, XCircle, ExternalLink } from 'lucide-react';
import { api } from '../api.js';

export default function RapidRevisionPage({ categories = [], onOpenStation, onToast }) {
  const [category, setCategory] = useState('all');
  const [cards, setCards] = useState([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sessionStats, setSessionStats] = useState({ got_it: 0, review: 0, missed: 0 });

  const loadCards = async (cat = category) => {
    setLoading(true);
    try {
      const data = await api(`/api/rapid?category=${encodeURIComponent(cat)}`);
      setCards(data.cards || []);
      setIdx(0);
      setFlipped(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCards(category); }, [category]);

  const grade = async (result) => {
    const card = cards[idx];
    if (!card) return;
    try {
      await api(`/api/rapid/${card.id}/grade`, { method: 'POST', body: { result } });
      setSessionStats((s) => ({ ...s, [result]: s[result] + 1 }));
      setFlipped(false);
      setIdx((i) => i + 1);
    } catch (err) {
      onToast(err.message, 'error');
    }
  };

  const current = cards[idx];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Rapid Revision Mode</h1>
          <p>Quick-fire diagnosis, classification, landmark, and complication drills fed by spaced repetition.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <span className="badge badge-emerald mono">Got it: {sessionStats.got_it}</span>
          <span className="badge badge-amber mono">Review: {sessionStats.review}</span>
          <span className="badge badge-crimson mono">Missed: {sessionStats.missed}</span>
        </div>
      </div>

      <div className="filter-bar">
        <button className={`pill ${category === 'all' ? 'active' : ''}`} onClick={() => setCategory('all')}>All Topics</button>
        {categories.map((c) => (
          <button key={c.id} className={`pill ${category === c.id ? 'active' : ''}`} onClick={() => setCategory(c.id)}>
            {c.code}. {c.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="muted" style={{ padding: 40, textAlign: 'center' }}>Loading flashcards…</div>
      ) : !current ? (
        <div className="card" style={{ maxWidth: 560, margin: '28px auto', textAlign: 'center', padding: 36 }}>
          <Zap size={34} style={{ color: 'var(--accent-text)', marginBottom: 10 }} />
          <h2 className="serif" style={{ margin: '0 0 8px' }}>Deck Completed!</h2>
          <p className="muted text-sm" style={{ marginBottom: 18 }}>
            You reviewed {sessionStats.got_it + sessionStats.review + sessionStats.missed} high-yield rapid cards. Missed cards are automatically pushed to the front next time.
          </p>
          <button className="btn btn-primary" onClick={() => loadCards(category)}>
            <RotateCcw size={15} /> Restart Deck
          </button>
        </div>
      ) : (
        <div className="flashcard-stage">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span className="text-sm muted mono">Card {idx + 1} of {cards.length}</span>
            <div className="progress-track" style={{ maxWidth: 240 }}>
              <div className="progress-fill" style={{ width: `${Math.round(((idx + 1) / cards.length) * 100)}%` }} />
            </div>
          </div>

          <div className="flashcard">
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span className="badge badge-blue">{current.category_code}. {current.category_name}</span>
                  <span className="badge badge-accent">{current.card_type}</span>
                </div>
                <span className="text-xs muted mono">Box {current.box}/5</span>
              </div>

              <div className="flashcard-prompt">{current.prompt}</div>

              {flipped && (
                <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
                  <div className="text-xs fw-700" style={{ color: 'var(--accent-text)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Model Rapid Answer</div>
                  <p style={{ margin: '0 0 10px', fontSize: 15, fontWeight: 500, whiteSpace: 'pre-line' }}>{current.answer}</p>
                  {current.key_points?.length > 0 && (
                    <ul className="text-sm secondary" style={{ margin: '0 0 10px', paddingLeft: 18 }}>
                      {current.key_points.map((k, i) => <li key={i}>{k}</li>)}
                    </ul>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                    <span className="text-xs muted">Ref: {current.reference_note}</span>
                    {current.station_id && (
                      <button className="btn btn-sm btn-ghost" onClick={() => onOpenStation(current.station_id)}>
                        Open Full Station <ExternalLink size={12} />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {!flipped ? (
              <button className="btn btn-primary btn-lg" onClick={() => setFlipped(true)}>
                <Eye size={17} /> Reveal Answer
              </button>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                <button className="btn btn-danger" onClick={() => grade('missed')}>
                  <XCircle size={15} /> Missed
                </button>
                <button className="btn btn-secondary" onClick={() => grade('review')}>
                  <RotateCcw size={15} /> Review Soon
                </button>
                <button className="btn btn-success" onClick={() => grade('got_it')}>
                  <CheckCircle2 size={15} /> Got It
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
