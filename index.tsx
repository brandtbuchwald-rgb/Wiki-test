import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home(): JSX.Element {
  return (
    <Layout title="Home" description="EHT Companion Hub">
      <main style={{padding:'2rem 1rem', maxWidth:900, margin:'0 auto'}}>
        <h1>EHT Companion Hub</h1>
        <p><em>Unofficial fan-made tools + wiki for Evil Hunter Tycoon.</em></p>
        <div style={{display:'grid', gap:'1rem'}}>
          <Link className="button button--primary" to="/tools/aspd">Attack Speed Calculator</Link>
          <Link className="button button--secondary" to="/tools/builds">Build Planner</Link>
          <Link className="button" to="/wiki/intro">Open the Wiki</Link>
          <Link className="button" to="/about">About / Disclaimer</Link>
        </div>
        <section style={{marginTop:'2rem'}}>
          <h2>Daily/Seasonal Timers</h2>
          <p>Placeholder for event timers. (You can add a simple React component here.)</p>
        </section>
      </main>
    </Layout>
  );
}
