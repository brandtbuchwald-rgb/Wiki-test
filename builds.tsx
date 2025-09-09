import React, { useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';

type Item = { id: string; slot: string; name: string; rarity: string; baseStats?: Record<string, number> };
type StatLine = { id: string; key: string; minVal: number; maxVal: number; appliesTo?: string[] };

function useJson<T>(path: string, initial: T): T {
  const [data, setData] = useState<T>(initial);
  useEffect(() => {
    fetch(path).then(r => r.json()).then(setData).catch(()=>{});
  }, [path]);
  return data;
}

export default function BuildPlanner() {
  const items = useJson<Item[]>('/data/items.json', []);
  const statlines = useJson<StatLine[]>('/data/statlines.json', []);
  const [selection, setSelection] = useState<Record<string, { itemId?: string; stats: { statId: string; value: number }[] }>>({});

  const slots = useMemo(() => Array.from(new Set(items.map(i => i.slot))), [items]);
  const itemsBySlot = useMemo(() => Object.groupBy?.(items, i => i.slot) ?? items.reduce((acc:any, it)=>{(acc[it.slot]=acc[it.slot]||[]).push(it);return acc;}, {}), [items]);

  function setItem(slot: string, itemId?: string) {
    setSelection(prev => ({...prev, [slot]: {...(prev[slot]||{stats:[]}), itemId}}));
  }
  function setStat(slot: string, idx: number, statId: string, value: number) {
    setSelection(prev => {
      const ent = prev[slot] || {stats: []};
      const stats = [...ent.stats];
      stats[idx] = {statId, value};
      return {...prev, [slot]: {...ent, stats}};
    });
  }

  const totals = useMemo(() => {
    const sums: Record<string, number> = {};
    for (const [slot, data] of Object.entries(selection)) {
      for (const s of data.stats) {
        const line = statlines.find(l => l.id === s.statId);
        if (!line) continue;
        sums[line.key] = (sums[line.key] ?? 0) + s.value;
      }
      const item = items.find(i=>i.id===data.itemId);
      if (item?.baseStats) {
        for (const [k,v] of Object.entries(item.baseStats)) sums[k] = (sums[k] ?? 0) + (v as number);
      }
    }
    return sums;
  }, [selection, statlines, items]);

  return (
    <Layout title="Build Planner" description="Plan gear and stat lines">
      <main style={{padding:'2rem 1rem', maxWidth:1000, margin:'0 auto'}}>
        <h1>Build Planner</h1>
        <p>Select an item per slot and add up to 4 stat lines each. Data is stored locally.</p>
        <div style={{display:'grid', gap:'1rem'}}>
          {slots.map(slot => (
            <div key={slot} style={{border:'1px solid var(--ifm-color-emphasis-300)', borderRadius:8, padding:'1rem'}}>
              <h3 style={{textTransform:'capitalize'}}>{slot}</h3>
              <label>Item:
                <select value={selection[slot]?.itemId ?? ''} onChange={e=>setItem(slot, e.target.value || undefined)}>
                  <option value="">— none —</option>
                  {(itemsBySlot[slot]||[]).map((it:Item)=>(<option key={it.id} value={it.id}>{it.name} ({it.rarity})</option>))}
                </select>
              </label>
              <div style={{display:'grid', gap:'.5rem', marginTop:'.5rem'}}>
                {[0,1,2,3].map(idx => {
                  const ent = selection[slot]?.stats[idx] ?? {statId:'', value:0};
                  return (
                    <div key={idx} style={{display:'flex', gap:'.5rem', alignItems:'center'}}>
                      <select value={ent.statId} onChange={e=>setStat(slot, idx, e.target.value, ent.value)}>
                        <option value="">— stat line —</option>
                        {statlines.map(s=>(<option key={s.id} value={s.id}>{s.key} ({s.minVal}-{s.maxVal})</option>))}
                      </select>
                      <input type="number" placeholder="value" value={ent.value} onChange={e=>setStat(slot, idx, ent.statId, parseFloat(e.target.value||'0'))}/>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <section style={{marginTop:'1rem'}}>
          <h2>Totals</h2>
          <pre>{JSON.stringify(totals, null, 2)}</pre>
        </section>
      </main>
    </Layout>
  );
}
