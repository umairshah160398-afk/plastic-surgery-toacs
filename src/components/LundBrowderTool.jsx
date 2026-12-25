import React, { useState, useMemo } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';

const REGIONS = [
  { key: 'head', label: 'Head & Neck', adultPct: 9, note: 'Higher in children' },
  { key: 'antTrunk', label: 'Anterior Trunk', adultPct: 18, note: 'Chest 9% + Abdomen 9%' },
  { key: 'postTrunk', label: 'Posterior Trunk', adultPct: 18, note: 'Upper 9% + Lower 9%' },
  { key: 'rArm', label: 'Right Upper Limb', adultPct: 9, note: 'Arm 4%, Forearm 3%, Hand 2.5%*' },
  { key: 'lArm', label: 'Left Upper Limb', adultPct: 9, note: 'Arm 4%, Forearm 3%, Hand 2.5%*' },
  { key: 'rLeg', label: 'Right Lower Limb', adultPct: 18, note: 'Thigh 9.5%, Leg 7%, Foot 3.5%*' },
  { key: 'lLeg', label: 'Left Lower Limb', adultPct: 18, note: 'Thigh 9.5%, Leg 7%, Foot 3.5%*' },
  { key: 'perineum', label: 'Perineum / Genitalia', adultPct: 1, note: '1%' }
];

export default function LundBrowderTool({ defaultWeight = 75, defaultHoursElapsed = 1 }) {
  const [fractions, setFractions] = useState({
    antTrunk: 1, rArm: 1, lArm: 0.5, rLeg: 0.25
  });
  const [weight, setWeight] = useState(defaultWeight);
  const [elapsed, setElapsed] = useState(defaultHoursElapsed);
  const [formula, setFormula] = useState(4); // 4 = Parkland, 2 = ABA Modified Adult

  const tbsa = useMemo(() => {
    return REGIONS.reduce((sum, r) => sum + r.adultPct * (fractions[r.key] || 0), 0);
  }, [fractions]);

  const total24h = Math.round(formula * weight * tbsa);
  const firstHalf = Math.round(total24h / 2);
  const remHoursFirst = Math.max(0.5, 8 - Number(elapsed || 0));
  const rateFirst8 = Math.round(firstHalf / remHoursFirst);
  const rateNext16 = Math.round(firstHalf / 16);

  const setFrac = (key, val) => setFractions((prev) => ({ ...prev, [key]: val }));
  const reset = () => setFractions({});

  return (
    <div className="card" style={{ borderColor: 'var(--accent)', background: 'var(--bg-elevated)', marginTop: 14 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Calculator size={18} style={{ color: 'var(--accent-text)' }} />
          <h3 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>Interactive TBSA &amp; Parkland Fluid Calculator (Adult Reference)</h3>
        </div>
        <button type="button" className="btn btn-sm btn-secondary" onClick={reset}>
          <RotateCcw size={13} /> Clear
        </button>
      </div>

      <p className="text-xs muted" style={{ margin: '0 0 12px' }}>
        Select fraction burned per region (partial- &amp; full-thickness ONLY — exclude simple erythema). *Approximate adult proportions; verify paediatric age-adjusted Lund &amp; Browder tables for patients &lt;15 years.
      </p>

      <div className="lb-grid">
        {REGIONS.map((r) => {
          const val = fractions[r.key] || 0;
          return (
            <div key={r.key} className={`lb-region ${val > 0 ? 'active' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="text-sm fw-600">{r.label}</span>
                <span className="mono text-xs fw-700" style={{ color: val > 0 ? 'var(--accent-text)' : 'var(--text-muted)' }}>
                  {(r.adultPct * val).toFixed(1)}%
                </span>
              </div>
              <div className="lb-btn-row">
                {[0, 0.25, 0.5, 0.75, 1].map((f) => (
                  <button type="button" key={f} className={val === f ? 'selected' : ''} onClick={() => setFrac(r.key, f)}>
                    {f === 0 ? '0' : f === 1 ? 'Full' : `${f * 100}%`}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
        <div className="field">
          <label>Weight (kg)</label>
          <input className="input mono" type="number" min="5" max="200" value={weight} onChange={(e) => setWeight(Math.max(1, Number(e.target.value)))} />
        </div>
        <div className="field">
          <label>Hours Elapsed Since Burn</label>
          <input className="input mono" type="number" step="0.5" min="0" max="7.5" value={elapsed} onChange={(e) => setElapsed(Math.max(0, Math.min(7.5, Number(e.target.value))))} />
        </div>
        <div className="field">
          <label>Formula (Ringer's Lactate)</label>
          <select className="select" value={formula} onChange={(e) => setFormula(Number(e.target.value))}>
            <option value={4}>Parkland (4 mL/kg/%TBSA)</option>
            <option value={2}>ABA Modified (2 mL/kg/%TBSA)</option>
          </select>
        </div>
      </div>

      <div className="vitals-grid" style={{ marginTop: 14 }}>
        <div className="vital-tile" style={{ background: 'var(--accent-soft)' }}>
          <div className="vital-label" style={{ color: 'var(--accent-text)' }}>Total TBSA</div>
          <div className="vital-value" style={{ fontSize: 19, color: 'var(--accent-text)' }}>{tbsa.toFixed(1)}%</div>
        </div>
        <div className="vital-tile">
          <div className="vital-label">24h Volume</div>
          <div className="vital-value">{total24h.toLocaleString()} mL</div>
        </div>
        <div className="vital-tile">
          <div className="vital-label">First 8h (Rem. {remHoursFirst.toFixed(1)}h)</div>
          <div className="vital-value">{rateFirst8.toLocaleString()} mL/h</div>
        </div>
        <div className="vital-tile">
          <div className="vital-label">Next 16h Rate</div>
          <div className="vital-value">{rateNext16.toLocaleString()} mL/h</div>
        </div>
        <div className="vital-tile">
          <div className="vital-label">Adult UO Target</div>
          <div className="vital-value">{Math.round(weight * 0.5)}–{Math.round(weight * 1.0)} mL/h</div>
        </div>
      </div>
    </div>
  );
}
