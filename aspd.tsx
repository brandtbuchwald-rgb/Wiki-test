import React, { useMemo, useState } from 'react';
import Layout from '@theme/Layout';

type CalcInput = {
  baseWeaponAspd: number;
  gearAspdPct: number;
  buffsAspdPct: number;
  capPct?: number;
};

function calcAspd(i: CalcInput) {
  const totalPct = Math.max(0, Math.min(i.capPct ?? 999, i.gearAspdPct + i.buffsAspdPct));
  const effective = i.baseWeaponAspd * (1 + totalPct / 100);
  const effectiveAspd = Math.round(effective * 1000) / 1000;
  return { effectiveAspd, totalPct };
}

export default function AspdPage() {
  const [base, setBase] = useState(1.20);
  const [gear, setGear] = useState(0);
  const [buffs, setBuffs] = useState(0);
  const [cap, setCap] = useState<number | ''>('');

  const result = useMemo(() => calcAspd({
    baseWeaponAspd: base,
    gearAspdPct: gear,
    buffsAspdPct: buffs,
    capPct: cap === '' ? undefined : cap,
  }), [base, gear, buffs, cap]);

  return (
    <Layout title="Attack Speed Calculator" description="EHT Attack Speed Calculator">
      <main style={{padding:'2rem 1rem', maxWidth:900, margin:'0 auto'}}>
        <h1>Attack Speed Calculator</h1>
        <div style={{display:'grid', gap:'1rem'}}>
          <label>Base Weapon (att/s)
            <input type="number" step="0.01" value={base} onChange={e=>setBase(parseFloat(e.target.value || '0'))} />
          </label>
          <label>Gear %
            <input type="number" step="1" value={gear} onChange={e=>setGear(parseFloat(e.target.value || '0'))} />
          </label>
          <label>Buffs %
            <input type="number" step="1" value={buffs} onChange={e=>setBuffs(parseFloat(e.target.value || '0'))} />
          </label>
          <label>Cap % (optional)
            <input type="number" step="1" value={cap} onChange={e=>setCap(e.target.value === '' ? '' : parseFloat(e.target.value))} />
          </label>
          <div style={{padding:'1rem', border:'1px solid var(--ifm-color-emphasis-300)', borderRadius:8}}>
            <strong>Total %:</strong> {result.totalPct.toFixed(1)}%<br/>
            <strong>Effective:</strong> {result.effectiveAspd} att/s
          </div>
        </div>
        <p style={{marginTop:'1rem'}}>Tip: add breakpoint logic if the game uses frame buckets.</p>
      </main>
    </Layout>
  );
}
