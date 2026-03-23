import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@400;600;700;800&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --black: #020408;
    --deep: #060d18;
    --surface: #0a1628;
    --card: #0d1f35;
    --border: rgba(0,200,255,0.12);
    --cyan: #00c8ff;
    --gold: #f5c542;
    --green: #00ff9d;
    --red: #ff4560;
    --text: #e8f4ff;
    --muted: #5a7a99;
    --glow: 0 0 30px rgba(0,200,255,0.25);
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--black);
    color: var(--text);
    font-family: 'Syne', sans-serif;
    overflow-x: hidden;
  }

  .noise {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    opacity: 0.4;
  }

  .grid-bg {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image: linear-gradient(rgba(0,200,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,200,255,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
  }

  /* NAV */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 18px 48px;
    background: rgba(2,4,8,0.85);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
  }

  .nav-logo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    letter-spacing: 4px;
    color: var(--cyan);
    text-shadow: 0 0 20px rgba(0,200,255,0.5);
  }

  .nav-logo span { color: var(--gold); }

  .nav-links {
    display: flex; gap: 32px; list-style: none;
  }

  .nav-links a {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    text-decoration: none;
    transition: color 0.2s;
  }

  .nav-links a:hover { color: var(--cyan); }

  .nav-cta {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 2px;
    padding: 10px 24px;
    background: transparent;
    border: 1px solid var(--cyan);
    color: var(--cyan);
    cursor: pointer;
    text-transform: uppercase;
    transition: all 0.2s;
  }

  .nav-cta:hover {
    background: var(--cyan);
    color: var(--black);
    box-shadow: var(--glow);
  }

  /* SECTIONS */
  section {
    position: relative; z-index: 1;
    min-height: 100vh;
    padding: 120px 48px 80px;
  }

  /* HERO */
  .hero {
    display: flex; flex-direction: column;
    justify-content: center; align-items: flex-start;
    padding-top: 160px;
    min-height: 100vh;
    overflow: hidden;
  }

  .hero-eyebrow {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: var(--cyan);
    margin-bottom: 24px;
    display: flex; align-items: center; gap: 12px;
  }

  .hero-eyebrow::before {
    content: '';
    display: block;
    width: 40px; height: 1px;
    background: var(--cyan);
    box-shadow: 0 0 8px var(--cyan);
  }

  .hero-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(72px, 10vw, 140px);
    line-height: 0.92;
    letter-spacing: 2px;
    margin-bottom: 32px;
  }

  .hero-title .line1 { color: var(--text); }
  .hero-title .line2 { color: var(--cyan); text-shadow: 0 0 40px rgba(0,200,255,0.4); }
  .hero-title .line3 { color: var(--gold); text-shadow: 0 0 40px rgba(245,197,66,0.4); }

  .hero-sub {
    max-width: 560px;
    font-size: 16px;
    line-height: 1.7;
    color: var(--muted);
    margin-bottom: 48px;
    font-weight: 400;
  }

  .hero-sub strong { color: var(--text); font-weight: 600; }

  .hero-stats {
    display: flex; gap: 48px; margin-bottom: 56px;
  }

  .hero-stat-value {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 48px;
    color: var(--cyan);
    line-height: 1;
    text-shadow: 0 0 20px rgba(0,200,255,0.4);
  }

  .hero-stat-label {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    margin-top: 4px;
  }

  .hero-btns { display: flex; gap: 16px; }

  .btn-primary {
    font-family: 'Space Mono', monospace;
    font-size: 12px;
    letter-spacing: 2px;
    padding: 16px 36px;
    background: var(--cyan);
    color: var(--black);
    border: none;
    cursor: pointer;
    text-transform: uppercase;
    font-weight: 700;
    transition: all 0.2s;
  }

  .btn-primary:hover {
    background: var(--text);
    box-shadow: 0 0 30px rgba(0,200,255,0.5);
    transform: translateY(-1px);
  }

  .btn-secondary {
    font-family: 'Space Mono', monospace;
    font-size: 12px;
    letter-spacing: 2px;
    padding: 16px 36px;
    background: transparent;
    color: var(--text);
    border: 1px solid rgba(255,255,255,0.15);
    cursor: pointer;
    text-transform: uppercase;
    transition: all 0.2s;
  }

  .btn-secondary:hover {
    border-color: var(--cyan);
    color: var(--cyan);
  }

  .hero-orb {
    position: absolute;
    right: -100px; top: 50%;
    transform: translateY(-50%);
    width: 700px; height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle at center, rgba(0,200,255,0.08) 0%, rgba(0,200,255,0.03) 40%, transparent 70%);
    border: 1px solid rgba(0,200,255,0.08);
    pointer-events: none;
  }

  .hero-orb::before {
    content: '';
    position: absolute; inset: 40px;
    border-radius: 50%;
    border: 1px solid rgba(0,200,255,0.06);
  }

  .hero-orb::after {
    content: '';
    position: absolute; inset: 120px;
    border-radius: 50%;
    border: 1px solid rgba(245,197,66,0.08);
  }

  /* SECTION HEADERS */
  .section-tag {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: var(--cyan);
    margin-bottom: 16px;
    display: flex; align-items: center; gap: 12px;
  }

  .section-tag::before {
    content: '';
    display: block; width: 24px; height: 1px;
    background: var(--cyan);
  }

  .section-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(48px, 6vw, 80px);
    line-height: 1;
    margin-bottom: 16px;
  }

  .section-sub {
    font-size: 15px;
    color: var(--muted);
    max-width: 560px;
    line-height: 1.7;
    margin-bottom: 64px;
  }

  /* HOW IT WORKS */
  .layers-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
    margin-top: 48px;
  }

  .layer-card {
    background: var(--card);
    border: 1px solid var(--border);
    padding: 40px 32px;
    position: relative;
    overflow: hidden;
    transition: all 0.3s;
  }

  .layer-card:hover {
    border-color: var(--cyan);
    box-shadow: var(--glow);
    transform: translateY(-2px);
  }

  .layer-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 2px;
  }

  .layer-card.l1::before { background: var(--cyan); box-shadow: 0 0 12px var(--cyan); }
  .layer-card.l2::before { background: var(--gold); box-shadow: 0 0 12px var(--gold); }
  .layer-card.l3::before { background: var(--green); box-shadow: 0 0 12px var(--green); }

  .layer-num {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 80px;
    line-height: 1;
    opacity: 0.06;
    position: absolute;
    top: 16px; right: 24px;
    color: var(--cyan);
  }

  .layer-icon {
    font-size: 32px; margin-bottom: 20px;
  }

  .layer-name {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    letter-spacing: 2px;
    margin-bottom: 8px;
  }

  .layer-card.l1 .layer-name { color: var(--cyan); }
  .layer-card.l2 .layer-name { color: var(--gold); }
  .layer-card.l3 .layer-name { color: var(--green); }

  .layer-desc {
    font-size: 14px;
    color: var(--muted);
    line-height: 1.7;
    margin-bottom: 24px;
  }

  .layer-features {
    list-style: none;
    display: flex; flex-direction: column; gap: 8px;
  }

  .layer-features li {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    color: var(--text);
    opacity: 0.7;
    display: flex; align-items: center; gap: 8px;
  }

  .layer-features li::before {
    content: '→';
    color: var(--cyan);
    font-size: 10px;
  }

  /* LIVE PREDICTION DEMO */
  .prediction-demo {
    background: var(--card);
    border: 1px solid var(--border);
    max-width: 820px;
    margin: 0 auto;
    overflow: hidden;
  }

  .demo-header {
    background: var(--surface);
    padding: 16px 24px;
    display: flex; align-items: center; justify-content: space-between;
    border-bottom: 1px solid var(--border);
  }

  .demo-title {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--cyan);
  }

  .live-badge {
    display: flex; align-items: center; gap: 6px;
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    color: var(--green);
    letter-spacing: 1px;
  }

  .live-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 8px var(--green);
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.8); }
  }

  .demo-body { padding: 32px; }

  .demo-question {
    font-size: 18px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 8px;
    line-height: 1.4;
  }

  .demo-meta {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 1px;
    margin-bottom: 28px;
  }

  .prediction-options {
    display: flex; flex-direction: column; gap: 12px;
    margin-bottom: 28px;
  }

  .pred-option {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 16px 20px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex; align-items: center; justify-content: space-between;
    position: relative;
    overflow: hidden;
  }

  .pred-option:hover {
    border-color: var(--cyan);
  }

  .pred-option.selected {
    border-color: var(--cyan);
    background: rgba(0,200,255,0.05);
  }

  .pred-option.correct {
    border-color: var(--green);
    background: rgba(0,255,157,0.05);
  }

  .pred-option.wrong {
    border-color: var(--red);
    background: rgba(255,69,96,0.05);
    opacity: 0.5;
  }

  .pred-fill {
    position: absolute; left: 0; top: 0; bottom: 0;
    background: rgba(0,200,255,0.06);
    transition: width 0.8s ease;
  }

  .pred-label {
    font-weight: 600;
    font-size: 14px;
    position: relative; z-index: 1;
  }

  .pred-pct {
    font-family: 'Space Mono', monospace;
    font-size: 13px;
    color: var(--cyan);
    position: relative; z-index: 1;
  }

  .pred-count {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    color: var(--muted);
    position: relative; z-index: 1;
    margin-top: 2px;
    text-align: right;
  }

  .demo-submit {
    width: 100%;
    font-family: 'Space Mono', monospace;
    font-size: 12px;
    letter-spacing: 2px;
    padding: 16px;
    background: var(--cyan);
    color: var(--black);
    border: none;
    cursor: pointer;
    text-transform: uppercase;
    font-weight: 700;
    transition: all 0.2s;
    margin-bottom: 24px;
  }

  .demo-submit:hover:not(:disabled) {
    background: var(--text);
    box-shadow: 0 0 20px rgba(0,200,255,0.4);
  }

  .demo-submit:disabled {
    opacity: 0.4; cursor: not-allowed;
  }

  .reward-banner {
    background: rgba(0,255,157,0.08);
    border: 1px solid rgba(0,255,157,0.2);
    padding: 16px 20px;
    display: flex; align-items: center; justify-content: space-between;
    animation: fadeIn 0.5s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .reward-text {
    font-family: 'Space Mono', monospace;
    font-size: 12px;
    color: var(--green);
    letter-spacing: 1px;
  }

  .reward-amount {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    color: var(--gold);
    text-shadow: 0 0 12px rgba(245,197,66,0.4);
  }

  .blockchain-badge {
    display: flex; align-items: center; gap: 6px;
    font-family: 'Space Mono', monospace;
    font-size: 9px;
    color: var(--muted);
    letter-spacing: 1px;
    margin-top: 12px;
  }

  /* MARKET */
  .market-grid {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 2px;
    margin-top: 48px;
  }

  .market-main {
    background: var(--card);
    border: 1px solid var(--border);
    padding: 40px;
  }

  .market-sidebar {
    display: flex; flex-direction: column; gap: 2px;
  }

  .market-card {
    background: var(--card);
    border: 1px solid var(--border);
    padding: 28px 32px;
    flex: 1;
    transition: all 0.2s;
  }

  .market-card:hover {
    border-color: var(--gold);
  }

  .market-card-label {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 8px;
  }

  .market-card-value {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 44px;
    color: var(--gold);
    line-height: 1;
    text-shadow: 0 0 20px rgba(245,197,66,0.3);
  }

  .market-card-sub {
    font-size: 13px;
    color: var(--muted);
    margin-top: 6px;
  }

  /* TAM BARS */
  .tam-bars {
    display: flex; flex-direction: column; gap: 20px;
    margin-top: 24px;
  }

  .tam-row { }

  .tam-label {
    display: flex; justify-content: space-between;
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    color: var(--text);
    margin-bottom: 8px;
  }

  .tam-track {
    height: 8px;
    background: rgba(255,255,255,0.05);
    border-radius: 0;
    overflow: hidden;
  }

  .tam-fill {
    height: 100%;
    border-radius: 0;
    transition: width 1.5s ease;
  }

  .tam-fill.tam { background: var(--cyan); box-shadow: 0 0 8px var(--cyan); }
  .tam-fill.sam { background: var(--gold); box-shadow: 0 0 8px var(--gold); }
  .tam-fill.som { background: var(--green); box-shadow: 0 0 8px var(--green); }

  /* REVENUE STREAMS */
  .revenue-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2px;
    margin-top: 32px;
  }

  .rev-card {
    background: var(--card);
    border: 1px solid var(--border);
    padding: 28px;
    transition: all 0.2s;
  }

  .rev-card:hover {
    border-color: var(--cyan);
    transform: translateY(-2px);
  }

  .rev-icon { font-size: 24px; margin-bottom: 12px; }

  .rev-title {
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 700;
    margin-bottom: 6px;
  }

  .rev-desc {
    font-size: 13px;
    color: var(--muted);
    line-height: 1.6;
  }

  .rev-price {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    color: var(--gold);
    margin-top: 12px;
  }

  /* LEADERBOARD */
  .leaderboard {
    background: var(--card);
    border: 1px solid var(--border);
    overflow: hidden;
    max-width: 720px;
  }

  .lb-header {
    background: var(--surface);
    padding: 16px 24px;
    display: grid;
    grid-template-columns: 48px 1fr auto auto auto;
    gap: 16px;
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    border-bottom: 1px solid var(--border);
  }

  .lb-row {
    padding: 16px 24px;
    display: grid;
    grid-template-columns: 48px 1fr auto auto auto;
    gap: 16px;
    align-items: center;
    border-bottom: 1px solid rgba(255,255,255,0.03);
    transition: background 0.15s;
  }

  .lb-row:hover { background: rgba(0,200,255,0.03); }

  .lb-row.top1 { background: rgba(245,197,66,0.04); }
  .lb-row.top1:hover { background: rgba(245,197,66,0.07); }

  .lb-rank {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 22px;
    color: var(--muted);
  }

  .lb-row.top1 .lb-rank { color: var(--gold); text-shadow: 0 0 10px rgba(245,197,66,0.4); }
  .lb-row.top2 .lb-rank { color: rgba(200,200,200,0.6); }
  .lb-row.top3 .lb-rank { color: rgba(180,120,60,0.7); }

  .lb-name {
    font-weight: 600;
    font-size: 14px;
  }

  .lb-tier {
    font-family: 'Space Mono', monospace;
    font-size: 9px;
    color: var(--cyan);
    letter-spacing: 1px;
    margin-top: 3px;
  }

  .lb-accuracy {
    font-family: 'Space Mono', monospace;
    font-size: 13px;
    color: var(--green);
    text-align: right;
  }

  .lb-preds {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    color: var(--muted);
    text-align: right;
  }

  .lb-earnings {
    font-family: 'Space Mono', monospace;
    font-size: 12px;
    color: var(--gold);
    text-align: right;
  }

  /* ROADMAP */
  .roadmap {
    display: flex; gap: 0;
    margin-top: 48px;
    overflow-x: auto;
    padding-bottom: 16px;
  }

  .season {
    flex: 1; min-width: 180px;
    border: 1px solid var(--border);
    border-right: none;
    padding: 32px 24px;
    position: relative;
    cursor: pointer;
    transition: all 0.2s;
    background: var(--card);
  }

  .season:last-child { border-right: 1px solid var(--border); }

  .season:hover, .season.active {
    background: rgba(0,200,255,0.04);
    border-color: var(--cyan);
    z-index: 2;
  }

  .season-num {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    color: var(--muted);
    margin-bottom: 12px;
    text-transform: uppercase;
  }

  .season-name {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 24px;
    letter-spacing: 2px;
    margin-bottom: 8px;
    color: var(--text);
  }

  .season.active .season-name { color: var(--cyan); }

  .season-desc {
    font-size: 12px;
    color: var(--muted);
    line-height: 1.6;
    margin-bottom: 16px;
  }

  .season-status {
    font-family: 'Space Mono', monospace;
    font-size: 9px;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 4px 10px;
    display: inline-block;
  }

  .status-live {
    color: var(--green);
    border: 1px solid rgba(0,255,157,0.3);
    background: rgba(0,255,157,0.05);
  }

  .status-next {
    color: var(--cyan);
    border: 1px solid rgba(0,200,255,0.3);
    background: rgba(0,200,255,0.05);
  }

  .status-upcoming {
    color: var(--muted);
    border: 1px solid rgba(90,122,153,0.3);
  }

  /* USER JOURNEY */
  .journey-steps {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2px;
    margin-top: 48px;
  }

  .journey-step {
    background: var(--card);
    border: 1px solid var(--border);
    padding: 32px 24px;
    position: relative;
    transition: all 0.2s;
  }

  .journey-step:hover {
    border-color: var(--gold);
    transform: translateY(-3px);
  }

  .journey-arrow {
    position: absolute;
    right: -14px; top: 50%;
    transform: translateY(-50%);
    width: 28px; height: 28px;
    background: var(--surface);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 12px;
    color: var(--cyan);
    z-index: 3;
  }

  .journey-step:last-child .journey-arrow { display: none; }

  .journey-step-num {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 60px;
    line-height: 1;
    opacity: 0.07;
    color: var(--gold);
    position: absolute;
    top: 12px; right: 16px;
  }

  .journey-icon { font-size: 28px; margin-bottom: 16px; }

  .journey-title {
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 700;
    margin-bottom: 8px;
    color: var(--text);
  }

  .journey-desc {
    font-size: 13px;
    color: var(--muted);
    line-height: 1.6;
  }

  /* CTA */
  .cta-section {
    background: var(--surface);
    border-top: 1px solid var(--border);
    text-align: center;
    padding: 120px 48px;
    position: relative;
    overflow: hidden;
  }

  .cta-section::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at center, rgba(0,200,255,0.06) 0%, transparent 70%);
  }

  .cta-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(56px, 8vw, 100px);
    line-height: 1;
    margin-bottom: 24px;
    position: relative; z-index: 1;
  }

  .cta-title span { color: var(--cyan); }

  .cta-sub {
    font-size: 16px;
    color: var(--muted);
    max-width: 480px;
    margin: 0 auto 48px;
    line-height: 1.7;
    position: relative; z-index: 1;
  }

  .cta-btns {
    display: flex; gap: 16px;
    justify-content: center;
    position: relative; z-index: 1;
    flex-wrap: wrap;
  }

  .seed-ask {
    background: var(--card);
    border: 1px solid var(--border);
    padding: 32px 40px;
    max-width: 480px;
    margin: 48px auto 0;
    position: relative; z-index: 1;
  }

  .seed-ask-label {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--cyan);
    margin-bottom: 8px;
  }

  .seed-ask-amount {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 56px;
    color: var(--gold);
    line-height: 1;
    text-shadow: 0 0 20px rgba(245,197,66,0.3);
    margin-bottom: 12px;
  }

  .seed-ask-desc {
    font-size: 14px;
    color: var(--muted);
    line-height: 1.6;
  }

  /* TICKER */
  .ticker {
    background: var(--surface);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    padding: 12px 0;
    overflow: hidden;
    position: relative;
  }

  .ticker-inner {
    display: flex; gap: 64px;
    animation: ticker 20s linear infinite;
    white-space: nowrap;
  }

  @keyframes ticker {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  .ticker-item {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    display: flex; align-items: center; gap: 10px;
  }

  .ticker-item .dot {
    width: 4px; height: 4px;
    border-radius: 50%;
    background: var(--cyan);
  }

  /* MINI CHART */
  .mini-chart {
    display: flex; align-items: flex-end; gap: 4px;
    height: 60px; margin-top: 16px;
  }

  .bar {
    flex: 1;
    background: var(--cyan);
    opacity: 0.4;
    transition: all 0.3s;
    border-radius: 2px 2px 0 0;
  }

  .bar:hover { opacity: 1; }
  .bar.highlight { opacity: 0.9; background: var(--gold); }

  /* WHATSAPP SIMULATION */
  .wa-section {
    background: var(--black);
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 64px;
    align-items: center;
  }
  .wa-phone { position: relative; width: 320px; margin: 0 auto; }
  .wa-frame {
    background: #111b21; border-radius: 36px; overflow: hidden;
    border: 8px solid #1a1a2e;
    box-shadow: 0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05);
  }
  .wa-status-bar {
    background: #111b21; padding: 10px 20px 6px;
    display: flex; justify-content: space-between; align-items: center;
    font-size: 11px; color: rgba(255,255,255,0.7); font-family: 'Space Mono', monospace;
  }
  .wa-header {
    background: #202c33; padding: 10px 16px;
    display: flex; align-items: center; gap: 12px;
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .wa-avatar {
    width: 36px; height: 36px; border-radius: 50%;
    background: linear-gradient(135deg, #00c8ff, #0066ff);
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; flex-shrink: 0;
  }
  .wa-contact-name { font-size: 14px; font-weight: 600; color: #e9edef; font-family: 'Syne', sans-serif; }
  .wa-contact-status { font-size: 11px; color: #00a884; font-family: 'Space Mono', monospace; }
  .wa-body {
    background: #0b141a; min-height: 380px; padding: 12px;
    display: flex; flex-direction: column; gap: 8px; overflow-y: auto; max-height: 380px;
  }
  .wa-msg {
    max-width: 85%; padding: 8px 12px 6px; border-radius: 8px;
    font-size: 13px; line-height: 1.5;
    animation: msgIn 0.3s ease;
  }
  @keyframes msgIn {
    from { opacity: 0; transform: translateY(8px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  .wa-msg.incoming {
    background: #202c33; color: #e9edef;
    border-radius: 0px 8px 8px 8px; align-self: flex-start;
  }
  .wa-msg.outgoing {
    background: #005c4b; color: #e9edef;
    border-radius: 8px 0px 8px 8px; align-self: flex-end;
  }
  .wa-msg-time {
    font-size: 10px; color: rgba(255,255,255,0.4); text-align: right;
    margin-top: 2px; font-family: 'Space Mono', monospace;
    display: flex; align-items: center; justify-content: flex-end; gap: 3px;
  }
  .wa-msg.incoming .wa-msg-time { justify-content: flex-start; }
  .wa-ticks { color: #53bdeb; font-size: 12px; }
  .wa-typing {
    background: #202c33; border-radius: 0px 8px 8px 8px;
    padding: 10px 14px; display: flex; gap: 4px; align-items: center;
    width: 60px; align-self: flex-start;
  }
  .wa-typing span {
    width: 6px; height: 6px; border-radius: 50%;
    background: rgba(255,255,255,0.4); animation: typingDot 1.2s infinite;
  }
  .wa-typing span:nth-child(2) { animation-delay: 0.2s; }
  .wa-typing span:nth-child(3) { animation-delay: 0.4s; }
  @keyframes typingDot {
    0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
    30% { transform: translateY(-4px); opacity: 1; }
  }
  .wa-input-bar {
    background: #202c33; padding: 8px 12px;
    display: flex; align-items: center; gap: 10px;
    border-top: 1px solid rgba(255,255,255,0.05);
  }
  .wa-input {
    flex: 1; background: #2a3942; border: none; border-radius: 24px;
    padding: 8px 16px; font-size: 13px; color: #e9edef;
    font-family: 'Syne', sans-serif; outline: none;
  }
  .wa-input::placeholder { color: rgba(255,255,255,0.3); }
  .wa-send {
    width: 36px; height: 36px; border-radius: 50%; background: #00a884;
    border: none; cursor: pointer; display: flex; align-items: center;
    justify-content: center; font-size: 16px; transition: all 0.2s; flex-shrink: 0;
  }
  .wa-send:hover { background: #00c89a; transform: scale(1.05); }
  .wa-send:disabled { background: #2a3942; cursor: not-allowed; opacity: 0.5; }
  .wa-quick-replies {
    display: flex; flex-wrap: wrap; gap: 8px; padding: 8px 12px;
    background: #111b21; border-top: 1px solid rgba(255,255,255,0.04);
  }
  .wa-quick-btn {
    background: #2a3942; border: 1px solid rgba(0,200,255,0.2);
    border-radius: 16px; padding: 6px 14px; font-size: 12px; color: #00c8ff;
    cursor: pointer; font-family: 'Space Mono', monospace; transition: all 0.15s;
    white-space: nowrap;
  }
  .wa-quick-btn:hover { background: rgba(0,200,255,0.1); border-color: var(--cyan); }
  .wa-replay-btn {
    width: 100%; background: transparent; border: 1px solid rgba(255,255,255,0.1);
    padding: 10px; color: rgba(255,255,255,0.4); font-family: 'Space Mono', monospace;
    font-size: 10px; letter-spacing: 2px; cursor: pointer; text-transform: uppercase; transition: all 0.2s;
  }
  .wa-replay-btn:hover { color: var(--cyan); border-color: var(--cyan); }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    .wa-section { grid-template-columns: 1fr; gap: 40px; }
    .wa-phone { width: 280px; }
  }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    nav { padding: 16px 20px; }
    .nav-links { display: none; }
    section { padding: 100px 20px 60px; }
    .layers-grid { grid-template-columns: 1fr; }
    .market-grid { grid-template-columns: 1fr; }
    .revenue-grid { grid-template-columns: 1fr; }
    .journey-steps { grid-template-columns: repeat(2, 1fr); }
    .hero-stats { gap: 24px; flex-wrap: wrap; }
    .hero-orb { display: none; }
    .cta-btns { flex-direction: column; align-items: center; }
    .roadmap { flex-direction: column; }
    .season { border-right: 1px solid var(--border); border-bottom: none; }
    .season:last-child { border-bottom: 1px solid var(--border); }
    .lb-header, .lb-row { grid-template-columns: 40px 1fr auto auto; }
    .lb-preds { display: none; }
  }
`;

const QUESTIONS = [
  {
    id: 1,
    text: "Will Asake hold #1 on Turntable this Friday?",
    category: "MUSIC · SEASON 1",
    options: ["YES — Asake stays #1", "NO — Another artist takes over", "TIE — Joint position"],
    votes: [312, 187, 44],
    correct: 0,
  },
  {
    id: 2,
    text: "Will Burna Boy's new single chart higher than Davido this week?",
    category: "MUSIC · SEASON 1",
    options: ["YES — Burna charts higher", "NO — Davido holds stronger", "Same chart position"],
    votes: [228, 301, 55],
    correct: 1,
  },
  {
    id: 3,
    text: "Will Wizkid drop surprise content before Sunday?",
    category: "MUSIC · SEASON 1",
    options: ["YES — Surprise incoming", "NO — Nothing this week"],
    votes: [445, 210],
    correct: 0,
  },
];

const LEADERS = [
  { rank: 1, name: "Chukwuemeka O.", tier: "ORACLE", accuracy: "84.2%", preds: 247, earnings: "₦142,500" },
  { rank: 2, name: "Fatima A.", tier: "PROPHET", accuracy: "81.7%", preds: 189, earnings: "₦98,200" },
  { rank: 3, name: "Babajide K.", tier: "PROPHET", accuracy: "79.4%", preds: 312, earnings: "₦87,600" },
  { rank: 4, name: "Amara N.", tier: "SEER", accuracy: "76.1%", preds: 156, earnings: "₦54,300" },
  { rank: 5, name: "Tosin W.", tier: "SEER", accuracy: "74.8%", preds: 201, earnings: "₦48,900" },
];

const SEASONS = [
  { num: "S01", name: "MUSIC", desc: "Turntable charts, Afrobeats predictions. 500 founding participants.", status: "live", icon: "🎵" },
  { num: "S02", name: "SPORTS", desc: "AFCON, FIFA World Cup qualifiers, NPFL match outcomes.", status: "next", icon: "⚽" },
  { num: "S03", name: "ENTERTAINMENT", desc: "Pop culture, TV ratings, viral content predictions.", status: "upcoming", icon: "🎬" },
  { num: "S04", name: "ECONOMICS", desc: "Naira movement, CBN policy, commodity prices.", status: "upcoming", icon: "📈" },
  { num: "S05", name: "POLITICS", desc: "2027 election cycle. Verified forecasting infrastructure.", status: "upcoming", icon: "🗳️" },
];

function AnimatedCounter({ end, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const duration = 1800;
        const step = (timestamp) => {
          if (!start) start = timestamp;
          const progress = Math.min((timestamp - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * end));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

function TamBar({ label, value, pct, color, delay }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => setWidth(pct), delay);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [pct, delay]);

  return (
    <div className="tam-row" ref={ref}>
      <div className="tam-label">
        <span>{label}</span>
        <span style={{ color: color === "tam" ? "var(--cyan)" : color === "sam" ? "var(--gold)" : "var(--green)" }}>{value}</span>
      </div>
      <div className="tam-track">
        <div className={`tam-fill ${color}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function PredictionDemo() {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [showReward, setShowReward] = useState(false);

  const q = QUESTIONS[qIndex];
  const total = q.votes.reduce((a, b) => a + b, 0);

  const handleSelect = (i) => {
    if (submitted) return;
    setSelected(i);
  };

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    setTimeout(() => setShowReward(true), 600);
  };

  const handleNext = () => {
    const next = (qIndex + 1) % QUESTIONS.length;
    setQIndex(next);
    setSelected(null);
    setSubmitted(false);
    setShowReward(false);
  };

  const isCorrect = submitted && selected === q.correct;

  return (
    <div className="prediction-demo">
      <div className="demo-header">
        <span className="demo-title">LIVE PREDICTION — TRY IT</span>
        <span className="live-badge">
          <span className="live-dot" />
          LIVE · SEASON 1
        </span>
      </div>
      <div className="demo-body">
        <div className="demo-question">{q.text}</div>
        <div className="demo-meta">{q.category} · {total + 1} PARTICIPANTS · SETTLES FRIDAY</div>

        <div className="prediction-options">
          {q.options.map((opt, i) => {
            const pct = Math.round((q.votes[i] / total) * 100);
            let cls = "pred-option";
            if (selected === i) cls += " selected";
            if (submitted && i === q.correct) cls += " correct";
            if (submitted && selected === i && i !== q.correct) cls += " wrong";

            return (
              <div key={i} className={cls} onClick={() => handleSelect(i)}>
                {submitted && <div className="pred-fill" style={{ width: `${pct}%` }} />}
                <div>
                  <div className="pred-label">{opt}</div>
                  {submitted && (
                    <div className="pred-count">{q.votes[i].toLocaleString()} predictions</div>
                  )}
                </div>
                <div>
                  {submitted ? (
                    <span className="pred-pct">{pct}%</span>
                  ) : (
                    selected === i && <span style={{ color: "var(--cyan)", fontSize: 16 }}>●</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {!submitted ? (
          <button className="demo-submit" onClick={handleSubmit} disabled={selected === null}>
            SUBMIT PREDICTION — EARN ₦1,000
          </button>
        ) : (
          <button className="demo-submit" onClick={handleNext}>
            NEXT PREDICTION →
          </button>
        )}

        {showReward && (
          <div>
            <div className="reward-banner">
              <div>
                <div className="reward-text">
                  {isCorrect ? "✓ CORRECT — BONUS EARNED" : "✗ PREDICTION LOGGED — BASE REWARD"}
                </div>
                <div className="reward-text" style={{ opacity: 0.6, fontSize: 10, marginTop: 4 }}>
                  Accuracy record updated on Solana blockchain
                </div>
              </div>
              <div className="reward-amount">{isCorrect ? "₦2,400" : "₦1,000"}</div>
            </div>
            <div className="blockchain-badge">
              <span>🔗</span>
              <span>TIMESTAMPED · 0x8f4a...3c2e · SOLANA MAINNET · IMMUTABLE</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const WA_SCRIPT = [
  { type: "incoming", text: "🎵 *NEW AGE PREDICTION — SEASON 1*\n\nWill Asake hold #1 on Turntable this Friday?\n\nReply with:\n*A* — Yes, Asake stays #1\n*B* — No, someone takes over\n*C* — It's a tie\n\n_Reply now to earn ₦1,000 instantly_ 🔥", delay: 800 },
  { type: "typing", delay: 2200 },
  { type: "outgoing", text: "A", delay: 3200 },
  { type: "typing", delay: 4000 },
  { type: "incoming", text: "✅ *Prediction received!*\n\n*Your pick:* Asake holds #1\n*Reward:* ₦1,000 sent ✓\n\n🔗 Logged on Solana blockchain\n_Record: 0x8f4a...3c2e_\n\n📊 Current votes:\nA — 58% (312 players)\nB — 35% (187 players)\nC — 7% (44 players)\n\n_Results settle Friday. Correct = bonus! 🏆_", delay: 5200 },
];

const WA_RESULT = { type: "incoming", text: "🏆 *PREDICTION SETTLED — SEASON 1*\n\n*Result:* Asake holds #1 ✅\n\n*You were RIGHT!*\n*Bonus earned:* ₦1,400\n*Total:* ₦2,400\n\n📈 Accuracy: 84.2% (↑ rank)\n🎖️ Tier: *SEER → PROPHET*\n\n_Next prediction drops Monday_ 🔮", delay: 0 };

function WhatsAppSim() {
  const [messages, setMessages] = useState([]);
  const [showTyping, setShowTyping] = useState(false);
  const [phase, setPhase] = useState("autoplay"); // autoplay | interactive | settled
  const [inputVal, setInputVal] = useState("");
  const [userSent, setUserSent] = useState(false);
  const bodyRef = useRef(null);
  const timerRefs = useRef([]);

  const scrollToBottom = () => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  };

  useEffect(() => { scrollToBottom(); }, [messages, showTyping]);

  const clearTimers = () => { timerRefs.current.forEach(clearTimeout); timerRefs.current = []; };

  const runAutoplay = () => {
    clearTimers();
    setMessages([]);
    setShowTyping(false);
    setPhase("autoplay");
    setUserSent(false);
    setInputVal("");

    WA_SCRIPT.forEach((item, i) => {
      if (item.type === "typing") {
        const t1 = setTimeout(() => setShowTyping(true), item.delay);
        const t2 = setTimeout(() => setShowTyping(false), item.delay + 900);
        timerRefs.current.push(t1, t2);
      } else {
        const t = setTimeout(() => {
          setMessages(prev => [...prev, item]);
          if (i === WA_SCRIPT.length - 1) setTimeout(() => setPhase("interactive"), 600);
        }, item.delay);
        timerRefs.current.push(t);
      }
    });
  };

  useEffect(() => { runAutoplay(); return () => clearTimers(); }, []);

  const handleSend = (text) => {
    const msg = text || inputVal.trim();
    if (!msg || userSent) return;
    setMessages(prev => [...prev, { type: "outgoing", text: msg }]);
    setUserSent(true);
    setInputVal("");
    setShowTyping(true);
    const t1 = setTimeout(() => {
      setShowTyping(false);
      setMessages(prev => [...prev, WA_RESULT]);
      setPhase("settled");
    }, 1800);
    timerRefs.current.push(t1);
  };

  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;

  const formatMsg = (text) => {
    return text.split("\n").map((line, i) => {
      const bold = line.replace(/\*(.*?)\*/g, '<strong>$1</strong>');
      const italic = bold.replace(/_(.*?)_/g, '<em style="color:rgba(255,255,255,0.5)">$1</em>');
      return <div key={i} dangerouslySetInnerHTML={{ __html: italic || '&nbsp;' }} />;
    });
  };

  return (
    <div className="wa-phone">
      <div className="wa-frame">
        <div className="wa-status-bar">
          <span>{timeStr}</span>
          <span>📶 ✦ 🔋</span>
        </div>
        <div className="wa-header">
          <div className="wa-avatar">🔮</div>
          <div>
            <div className="wa-contact-name">New Age Bot</div>
            <div className="wa-contact-status">{phase === "autoplay" ? "typing..." : "online"}</div>
          </div>
        </div>

        <div className="wa-body" ref={bodyRef}>
          {messages.map((msg, i) => (
            <div key={i} className={`wa-msg ${msg.type}`}>
              {formatMsg(msg.text)}
              <div className="wa-msg-time">
                {timeStr}
                {msg.type === "outgoing" && <span className="wa-ticks">✓✓</span>}
              </div>
            </div>
          ))}
          {showTyping && (
            <div className="wa-typing">
              <span /><span /><span />
            </div>
          )}
        </div>

        {phase === "interactive" && !userSent && (
          <div className="wa-quick-replies">
            {["A — Asake stays 🔥", "B — Someone takes over", "C — It's a tie"].map((opt, i) => (
              <button key={i} className="wa-quick-btn" onClick={() => handleSend(opt.split(" — ")[0])}>
                {opt}
              </button>
            ))}
          </div>
        )}

        <div className="wa-input-bar">
          <input
            className="wa-input"
            placeholder={phase === "autoplay" ? "Waiting..." : phase === "settled" ? "Prediction settled ✓" : "Type your vote..."}
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
            disabled={phase === "autoplay" || phase === "settled" || userSent}
          />
          <button className="wa-send" onClick={() => handleSend()} disabled={phase === "autoplay" || phase === "settled" || userSent || !inputVal.trim()}>
            ➤
          </button>
        </div>

        {phase === "settled" && (
          <button className="wa-replay-btn" onClick={runAutoplay}>↺ REPLAY DEMO</button>
        )}
      </div>
    </div>
  );
}

export default function NewAgeDemo() {
  const [activeSection, setActiveSection] = useState("hero");
  const [activeSeason, setActiveSeason] = useState(0);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const tickerItems = [
    "48,000 SUBSCRIBERS", "SOLANA BLOCKCHAIN", "VERIFIED PREDICTIONS",
    "MUSIC → SPORTS → POLITICS", "SEED ROUND OPEN", "2027 ELECTION READY",
    "TURNTABLE VERIFIED", "NAIRA REWARDS", "ACCURACY ON RECORD",
    "48,000 SUBSCRIBERS", "SOLANA BLOCKCHAIN", "VERIFIED PREDICTIONS",
    "MUSIC → SPORTS → POLITICS", "SEED ROUND OPEN", "2027 ELECTION READY",
    "TURNTABLE VERIFIED", "NAIRA REWARDS", "ACCURACY ON RECORD",
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="noise" />
      <div className="grid-bg" />

      <nav>
        <div className="nav-logo">NEW <span>AGE</span></div>
        <ul className="nav-links">
          <li><a href="#" onClick={() => scrollTo("how")}>How It Works</a></li>
          <li><a href="#" onClick={() => scrollTo("demo")}>Live Demo</a></li>
          <li><a href="#" onClick={() => scrollTo("whatsapp")}>WhatsApp</a></li>
          <li><a href="#" onClick={() => scrollTo("market")}>Market</a></li>
          <li><a href="#" onClick={() => scrollTo("journey")}>Journey</a></li>
          <li><a href="#" onClick={() => scrollTo("roadmap")}>Roadmap</a></li>
        </ul>
        <button className="nav-cta" onClick={() => scrollTo("invest")}>Invest</button>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-eyebrow">Nigeria's Prediction Intelligence Network</div>
        <div className="hero-title">
          <div className="line1">WHO DECIDES</div>
          <div className="line2">ELECTIONS?</div>
          <div className="line3">DATA DOES.</div>
        </div>
        <p className="hero-sub">
          New Age is a <strong>national prediction intelligence network</strong> built on top of a verified Nigerian community — delivering real-time crowd intelligence that campaigns, brands, and institutions pay for.
        </p>
        <div className="hero-stats">
          <div>
            <div className="hero-stat-value"><AnimatedCounter end={48} suffix="K" /></div>
            <div className="hero-stat-label">YouTube Subscribers</div>
          </div>
          <div>
            <div className="hero-stat-value"><AnimatedCounter end={2} suffix=" Yrs" /></div>
            <div className="hero-stat-label">Community Proof</div>
          </div>
          <div>
            <div className="hero-stat-value"><AnimatedCounter end={100} suffix="%" /></div>
            <div className="hero-stat-label">Blockchain Verified</div>
          </div>
          <div>
            <div className="hero-stat-value">2027</div>
            <div className="hero-stat-label">Election Runway</div>
          </div>
        </div>
        <div className="hero-btns">
          <button className="btn-primary" onClick={() => scrollTo("demo")}>Try Live Demo</button>
          <button className="btn-secondary" onClick={() => scrollTo("invest")}>Seed Round →</button>
        </div>
        <div className="hero-orb" />
      </section>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-inner">
          {tickerItems.map((item, i) => (
            <div key={i} className="ticker-item">
              <span className="dot" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section id="how" style={{ background: "var(--deep)" }}>
        <div className="section-tag">Architecture</div>
        <div className="section-title">THREE LAYERS.<br />ONE MOAT.</div>
        <div className="section-sub">Remove any one layer and the other two fail. That interdependency is the product.</div>

        <div className="layers-grid">
          <div className="layer-card l1">
            <div className="layer-num">01</div>
            <div className="layer-icon">🎮</div>
            <div className="layer-name">THE GAME</div>
            <div className="layer-desc">WhatsApp predictions with instant Naira rewards. No app. No account. Just the infrastructure already in their hands.</div>
            <ul className="layer-features">
              <li>WhatsApp webhook — zero friction entry</li>
              <li>₦1,000 reward just for participating</li>
              <li>Bonus earnings for correct predictions</li>
              <li>Public accuracy record compounds over time</li>
              <li>Tiers: Newcomer → Seer → Prophet → Oracle</li>
            </ul>
          </div>

          <div className="layer-card l2">
            <div className="layer-num">02</div>
            <div className="layer-icon">🧠</div>
            <div className="layer-name">INTELLIGENCE ENGINE</div>
            <div className="layer-desc">Every prediction is aggregated, timestamped on Solana, and cross-referenced against named public sources. New Age never decides who was right. The record does.</div>
            <ul className="layer-features">
              <li>Solana blockchain timestamping</li>
              <li>Turntable verifies music outcomes</li>
              <li>CBN verifies economic outcomes</li>
              <li>INEC verifies election results</li>
              <li>Verified intelligence sold to institutions</li>
            </ul>
          </div>

          <div className="layer-card l3">
            <div className="layer-num">03</div>
            <div className="layer-icon">📺</div>
            <div className="layer-name">MEDIA NETWORK</div>
            <div className="layer-desc">YouTube as home base. TikTok as acquisition funnel. X for institutional and press visibility. The game generates data. The media makes it national.</div>
            <ul className="layer-features">
              <li>48K YouTube subscribers — 2 years earned</li>
              <li>15,000 views on Wizkid 'Mado' content</li>
              <li>11,000 views Davido × Odumodu Black</li>
              <li>TikTok acquisition funnel — youth native</li>
              <li>X for Channels TV & press citations</li>
            </ul>
          </div>
        </div>
      </section>

      {/* LIVE PREDICTION DEMO */}
      <section id="demo">
        <div className="section-tag">Interactive Demo</div>
        <div className="section-title">MAKE YOUR<br />PREDICTION.</div>
        <div className="section-sub">This is what 48,000 subscribers experience every week. Submit a prediction, earn Naira, build your record — timestamped forever on blockchain.</div>
        <PredictionDemo />

        <div style={{ marginTop: 64 }}>
          <div className="section-tag" style={{ marginBottom: 24 }}>Accuracy Leaderboard</div>
          <div className="leaderboard">
            <div className="lb-header">
              <span>#</span>
              <span>Predictor</span>
              <span>Accuracy</span>
              <span>Predictions</span>
              <span>Earnings</span>
            </div>
            {LEADERS.map((l, i) => (
              <div key={l.rank} className={`lb-row top${l.rank}`}>
                <div className="lb-rank">{l.rank}</div>
                <div>
                  <div className="lb-name">{l.name}</div>
                  <div className="lb-tier">{l.tier}</div>
                </div>
                <div className="lb-accuracy">{l.accuracy}</div>
                <div className="lb-preds">{l.preds}</div>
                <div className="lb-earnings">{l.earnings}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHATSAPP SIMULATION */}
      <section id="whatsapp" className="wa-section" style={{ padding: "100px 48px" }}>
        <div className="wa-explainer">
          <div className="section-tag">Zero Friction Entry</div>
          <div className="section-title">NO APP.<br />JUST<br />WHATSAPP.</div>
          <div className="section-sub">
            Nigerian youth already have everything they need. New Age meets them where they are — a single WhatsApp message is all it takes to participate, earn, and start building a verified prediction record on the blockchain.
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 8 }}>
            {[
              { icon: "📲", label: "Question arrives", desc: "Culturally timed prediction drops directly in WhatsApp" },
              { icon: "💬", label: "One reply", desc: "Text or voice note — no signup, no friction, no app download" },
              { icon: "⚡", label: "Instant ₦1,000", desc: "Naira reward sent immediately just for participating" },
              { icon: "🔗", label: "Blockchain logged", desc: "Prediction timestamped on Solana — public, permanent, yours" },
            ].map((s) => (
              <div key={s.label} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ fontSize: 22, flexShrink: 0, marginTop: 2 }}>{s.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text)", marginBottom: 2 }}>{s.label}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 32, padding: "16px 20px", background: "var(--card)", border: "1px solid var(--border)", borderLeft: "2px solid var(--gold)" }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "var(--gold)", letterSpacing: 1, marginBottom: 6, textTransform: "uppercase" }}>The Key Insight</div>
            <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>Any platform can build a WhatsApp webhook. What can't be copied is <strong style={{ color: "var(--text)" }}>two years of community trust</strong> and a verified accuracy record that grows stronger every season.</div>
          </div>
        </div>
        <WhatsAppSim />
      </section>

      {/* MARKET */}
      <section id="market" style={{ background: "var(--deep)" }}>
        <div className="section-tag">Market Opportunity</div>
        <div className="section-title">THE INTELLIGENCE<br />MARKET IS REAL.</div>
        <div className="section-sub">Campaigns spend millions on unreliable polls. New Age replaces opinion with verified, timestamped, crowd-sourced accuracy.</div>

        <div className="market-grid">
          <div className="market-main">
            <div style={{ marginBottom: 8, color: "var(--muted)", fontSize: 13, fontFamily: "'Space Mono', monospace", letterSpacing: 2, textTransform: "uppercase" }}>Nigeria Political Intelligence Market</div>
            <TamBar label="TAM — Total Addressable" value="$2.4B" pct={100} color="tam" delay={200} />
            <div style={{ marginTop: 20 }}>
              <TamBar label="SAM — Serviceable Addressable" value="$480M" pct={65} color="sam" delay={400} />
            </div>
            <div style={{ marginTop: 20 }}>
              <TamBar label="SOM — Serviceable Obtainable" value="$48M" pct={30} color="som" delay={600} />
            </div>

            <div style={{ marginTop: 40, borderTop: "1px solid var(--border)", paddingTop: 32 }}>
              <div style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'Space Mono', monospace", letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>Community Growth (Monthly Views)</div>
              <div className="mini-chart">
                {[30, 35, 28, 42, 38, 55, 62, 70, 68, 85, 90, 100].map((h, i) => (
                  <div key={i} className={`bar ${i >= 10 ? "highlight" : ""}`} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "var(--muted)", marginTop: 8 }}>JAN — DEC 2024 · YOUTUBE</div>
            </div>
          </div>

          <div className="market-sidebar">
            <div className="market-card">
              <div className="market-card-label">Nigerian Youth Online</div>
              <div className="market-card-value"><AnimatedCounter end={87} suffix="M" /></div>
              <div className="market-card-sub">Nigerians aged 18–35 with internet access</div>
            </div>
            <div className="market-card">
              <div className="market-card-label">2027 Election Spend (Est.)</div>
              <div className="market-card-value">$1.2B</div>
              <div className="market-card-sub">Campaign intelligence & polling combined</div>
            </div>
            <div className="market-card">
              <div className="market-card-label">Time to Election</div>
              <div className="market-card-value" style={{ color: "var(--green)" }}>~24 Mo</div>
              <div className="market-card-sub">New Age arrives with 2 years verified data</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 48 }}>
          <div className="section-tag" style={{ marginBottom: 24 }}>Revenue Streams</div>
          <div className="revenue-grid">
            {[
              { icon: "🎵", title: "Record Labels", desc: "Early signal intelligence on which artist is about to break. Predictive A&R data from verified youth.", price: "₦500K–₦2M / season" },
              { icon: "📣", title: "Brand Partnerships", desc: "Access to verified Nigerian youth with opinions on record. Highest-quality audience in market.", price: "₦1M–₦5M / campaign" },
              { icon: "🏛️", title: "Government Agencies", desc: "Commissioned forecasting for policy, economic sentiment, and public opinion measurement.", price: "Custom contracts" },
              { icon: "📰", title: "Media Organisations", desc: "License the New Age Youth Index for editorial. Once Channels TV cites it, each citation makes the next more likely.", price: "₦2M–₦8M / year" },
            ].map((r) => (
              <div key={r.title} className="rev-card">
                <div className="rev-icon">{r.icon}</div>
                <div className="rev-title">{r.title}</div>
                <div className="rev-desc">{r.desc}</div>
                <div className="rev-price">{r.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USER JOURNEY */}
      <section id="journey">
        <div className="section-tag">User Journey</div>
        <div className="section-title">FROM WHATSAPP<br />TO ORACLE.</div>
        <div className="section-sub">No app. No account. Nigerian youth already have everything they need. We meet them where they are.</div>

        <div className="journey-steps">
          {[
            { icon: "📲", title: "Receive Question", desc: "A prediction question drops on WhatsApp. Simple, culturally timed. Voice note or text accepted.", num: "01" },
            { icon: "💬", title: "Send Prediction", desc: "Participant replies with their prediction. No signup. No friction. Just an opinion with a record.", num: "02" },
            { icon: "₦", title: "Earn Instantly", desc: "₦1,000 hits immediately for participating. Correct predictions earn bonus. Accuracy record grows.", num: "03" },
            { icon: "🏆", title: "Build Reputation", desc: "Public accuracy record compounds over time. From Newcomer to Oracle — the record becomes the asset.", num: "04" },
          ].map((s, i) => (
            <div key={i} className="journey-step">
              <div className="journey-step-num">{s.num}</div>
              <div className="journey-icon">{s.icon}</div>
              <div className="journey-title">{s.title}</div>
              <div className="journey-desc">{s.desc}</div>
              {i < 3 && <div className="journey-arrow">→</div>}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 64, background: "var(--card)", border: "1px solid var(--border)", padding: "40px" }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "var(--cyan)", marginBottom: 16 }}>The Moat In Plain Language</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {[
              { label: "Community", value: "2 years of cultural credibility. 48K subscribers who trusted first.", color: "var(--cyan)" },
              { label: "Accuracy Record", value: "Blockchain-timestamped predictions going back to Season 1. Cannot be faked.", color: "var(--gold)" },
              { label: "Index Authority", value: "Once Channels TV cites the New Age Index, each citation compounds the next.", color: "var(--green)" },
            ].map((m) => (
              <div key={m.label}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: m.color, marginBottom: 8, letterSpacing: 2 }}>{m.label}</div>
                <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>{m.value}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 24, padding: "20px 24px", background: "rgba(0,200,255,0.04)", borderLeft: "2px solid var(--cyan)" }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "var(--text)", lineHeight: 1.7 }}>
              "A competitor starting today would reach the 2027 election cycle with nothing. <span style={{ color: "var(--cyan)" }}>New Age arrives with two years of verified accuracy.</span> That gap does not close quickly."
            </div>
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap" style={{ background: "var(--deep)" }}>
        <div className="section-tag">Season Roadmap</div>
        <div className="section-title">MUSIC TODAY.<br />ELECTIONS 2027.</div>
        <div className="section-sub">Each season expands the verified accuracy record. By the time New Age reaches the election cycle, it will have spent two years calling outcomes correctly.</div>

        <div className="roadmap">
          {SEASONS.map((s, i) => (
            <div
              key={i}
              className={`season ${activeSeason === i ? "active" : ""}`}
              onClick={() => setActiveSeason(i)}
            >
              <div className="season-num">{s.num}</div>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
              <div className="season-name">{s.name}</div>
              <div className="season-desc">{s.desc}</div>
              <span className={`season-status ${s.status === "live" ? "status-live" : s.status === "next" ? "status-next" : "status-upcoming"}`}>
                {s.status === "live" ? "● LIVE NOW" : s.status === "next" ? "NEXT UP" : "UPCOMING"}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA / INVEST */}
      <section className="cta-section" id="invest">
        <div className="cta-title">
          THIS IS NOT A STARTUP.<br />
          <span>THIS IS INFRASTRUCTURE.</span>
        </div>
        <div className="cta-sub">
          Two years of community trust, cultural credibility, and blockchain-verified accuracy — already paid for. We are raising a seed round to build the product the community has already proven.
        </div>

        <div className="seed-ask">
          <div className="seed-ask-label">Seed Round Ask</div>
          <div className="seed-ask-amount">$750,000</div>
          <div className="seed-ask-desc">
            To fund Season 1 launch, WhatsApp infrastructure build, Solana integration, participant rewards, team, and 12-month runway. <strong style={{ color: "var(--text)" }}>The community already exists. We are building the rails beneath it.</strong>
          </div>
        </div>

        <div className="cta-btns" style={{ marginTop: 40 }}>
          <button className="btn-primary">Request Pitch Deck</button>
          <button className="btn-secondary">Schedule a Call</button>
        </div>

        <div style={{ marginTop: 64, fontFamily: "'Space Mono', monospace", fontSize: 10, color: "var(--muted)", letterSpacing: 2, textTransform: "uppercase" }}>
          NEW AGE · NATIONAL PREDICTION INTELLIGENCE NETWORK · NIGERIA · 2024
        </div>
      </section>
    </>
  );
}
