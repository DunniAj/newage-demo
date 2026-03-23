import { useState, useEffect, useRef, useCallback } from "react";

function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function AnimatedCounter({ end, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useScrollReveal(0.1);
  useEffect(() => {
    if (!visible) return;
    let start = null;
    const duration = 2000;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [visible, end]);
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

function NigeriaMap() {
  const [ref, visible] = useScrollReveal(0.2);
  return (
    <div ref={ref} style={{
      position:"relative", width:"100%", maxWidth:400, margin:"0 auto",
      opacity: visible?1:0, transform: visible?"scale(1)":"scale(0.85)",
      transition:"all 1.2s cubic-bezier(0.16,1,0.3,1)"
    }}>
      {[0,1,2].map(i=>(
        <div key={i} style={{
          position:"absolute", inset:`${-20-i*20}px`, borderRadius:"50%",
          border:`1px solid rgba(0,200,255,${0.08-i*0.02})`,
          animation:`ringPulse ${3+i}s ease-in-out infinite`, animationDelay:`${i*0.5}s`,
          pointerEvents:"none"
        }}/>
      ))}
      <svg viewBox="0 0 400 400" style={{width:"100%",filter:"drop-shadow(0 0 24px rgba(0,200,255,0.35))"}}>
        <defs>
          <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00c8ff" stopOpacity="0.12"/>
            <stop offset="100%" stopColor="#00c8ff" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="nigeriaFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0d2a4a"/>
            <stop offset="100%" stopColor="#061020"/>
          </linearGradient>
          <filter id="cityGlowFilter">
            <feGaussianBlur stdDeviation="2.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <circle cx="200" cy="200" r="188" fill="url(#mapGlow)"/>
        <path d="M118,82 L158,72 L200,67 L242,72 L282,82 L312,102 L330,132 L334,162 L322,192 L308,212 L318,242 L312,272 L292,292 L268,302 L244,312 L220,317 L200,320 L180,317 L156,312 L134,297 L114,277 L98,254 L84,228 L80,204 L86,174 L92,144 L102,114 Z"
          fill="url(#nigeriaFill)" stroke="#00c8ff" strokeWidth="1.5"
          strokeDasharray={visible?"0":"1000"} style={{transition:visible?"stroke-dasharray 2s ease":"none"}}
        />
        <path d="M118,82 L118,277 M158,72 L158,312 M200,67 L200,320 M242,72 L242,317 M282,82 L282,302 M84,228 L334,162 M80,204 L322,192 M86,174 L330,132"
          stroke="rgba(0,200,255,0.1)" strokeWidth="0.8" fill="none"/>
        {[
          {x:200,y:195,label:"Abuja",size:8,color:"#f5c542",main:true,i:0},
          {x:152,y:258,label:"Lagos",size:6,color:"#00c8ff",main:false,i:1},
          {x:244,y:152,label:"Kano",size:5,color:"#00ff9d",main:false,i:2},
          {x:272,y:234,label:"Enugu",size:4,color:"#00c8ff",main:false,i:3},
          {x:138,y:212,label:"Ibadan",size:4,color:"#00c8ff",main:false,i:4},
          {x:298,y:194,label:"PH",size:4,color:"#00ff9d",main:false,i:5},
        ].map(city=>(
          <g key={city.label} style={{opacity:visible?1:0,transition:`opacity 0.5s ease ${0.8+city.i*0.15}s`}}>
            <circle cx={city.x} cy={city.y} r={city.size+8} fill={city.color} opacity="0.08"
              style={{animation:`cityRing 2.5s ease-in-out infinite`,animationDelay:`${city.i*0.4}s`}}/>
            <circle cx={city.x} cy={city.y} r={city.size} fill={city.color} filter="url(#cityGlowFilter)"/>
            <text x={city.x+city.size+5} y={city.y+4} fill={city.color} fontSize={city.main?"11":"9"}
              fontFamily="Space Mono" opacity="0.9">{city.label}</text>
          </g>
        ))}
        {visible&&[
          {x1:200,y1:195,x2:152,y2:258},
          {x1:200,y1:195,x2:244,y2:152},
          {x1:200,y1:195,x2:298,y2:194},
          {x1:200,y1:195,x2:138,y2:212},
        ].map((l,i)=>(
          <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke="#00c8ff" strokeWidth="0.7" opacity="0.25" strokeDasharray="3 4"
            style={{animation:`dashAnim 2s linear infinite`,animationDelay:`${i*0.6}s`}}/>
        ))}
        <circle cx="200" cy="195" r="18" fill="none" stroke="#f5c542" strokeWidth="1" opacity="0.5"
          style={{animation:"centralRing 2s ease-in-out infinite"}}/>
        <circle cx="200" cy="195" r="4" fill="#f5c542" filter="url(#cityGlowFilter)"/>
      </svg>
      <style>{`
        @keyframes ringPulse{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.1;transform:scale(1.04)}}
        @keyframes cityRing{0%,100%{r:12;opacity:.08}50%{r:18;opacity:.18}}
        @keyframes centralRing{0%,100%{r:18;opacity:.5}50%{r:28;opacity:.1}}
        @keyframes dashAnim{to{stroke-dashoffset:-14}}
      `}</style>
    </div>
  );
}

function ParticleField({ count=30 }) {
  const particles = useRef(
    Array.from({length:count},(_,i)=>({
      id:i, x:Math.random()*100, y:Math.random()*100,
      size:Math.random()*2+0.5, speed:Math.random()*20+15,
      delay:Math.random()*10, opacity:Math.random()*0.35+0.1,
      color:Math.random()>.6?"#00c8ff":Math.random()>.5?"#f5c542":"#00ff9d"
    }))
  );
  return (
    <div style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:0}}>
      {particles.current.map(p=>(
        <div key={p.id} style={{
          position:"absolute",left:`${p.x}%`,top:`${p.y}%`,
          width:p.size,height:p.size,borderRadius:"50%",
          background:p.color,opacity:p.opacity,
          boxShadow:`0 0 ${p.size*3}px ${p.color}`,
          animation:`floatP ${p.speed}s ease-in-out infinite`,
          animationDelay:`${p.delay}s`
        }}/>
      ))}
      <style>{`@keyframes floatP{0%,100%{transform:translateY(0) translateX(0)}25%{transform:translateY(-18px) translateX(8px)}50%{transform:translateY(-8px) translateX(-8px)}75%{transform:translateY(-22px) translateX(4px)}}`}</style>
    </div>
  );
}

function Reveal({ children, delay=0, direction="up", style={} }) {
  const [ref, visible] = useScrollReveal(0.1);
  const t = {up:"translateY(36px)",down:"translateY(-36px)",left:"translateX(-36px)",right:"translateX(36px)"};
  return (
    <div ref={ref} style={{
      opacity:visible?1:0,
      transform:visible?"translate(0)":t[direction],
      transition:`opacity 0.75s ease ${delay}s,transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      ...style
    }}>{children}</div>
  );
}

function PulseIcon({ icon, color="#00c8ff", size=48 }) {
  return (
    <div style={{position:"relative",width:size,height:size,flexShrink:0}}>
      <div style={{position:"absolute",inset:-10,borderRadius:"50%",background:`${color}12`,animation:"pi1 2.5s ease-in-out infinite"}}/>
      <div style={{position:"absolute",inset:-4,borderRadius:"50%",background:`${color}08`,animation:"pi2 2.5s ease-in-out infinite 0.5s"}}/>
      <div style={{width:size,height:size,borderRadius:"50%",background:`${color}16`,border:`1.5px solid ${color}38`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*0.44,position:"relative",zIndex:1,boxShadow:`0 0 18px ${color}28`}}>{icon}</div>
      <style>{`@keyframes pi1{0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.35);opacity:.2}}@keyframes pi2{0%,100%{transform:scale(1);opacity:.4}50%{transform:scale(1.6);opacity:.1}}`}</style>
    </div>
  );
}

function DataFlowLine({ vertical=false }) {
  return (
    <div style={{position:"relative",width:vertical?2:"100%",height:vertical?60:2,background:"rgba(0,200,255,0.08)",overflow:"hidden",margin:vertical?"0 auto":"20px 0"}}>
      <div style={{position:"absolute",width:vertical?"100%":"30%",height:vertical?"30%":"100%",background:"linear-gradient(90deg,transparent,#00c8ff,transparent)",animation:`dfl${vertical?"V":"H"} 2s linear infinite`}}/>
      <style>{`@keyframes dflH{from{left:-30%}to{left:100%}}@keyframes dflV{from{top:-30%}to{top:100%}}`}</style>
    </div>
  );
}

const QUESTIONS=[
  {id:1,text:"Will Asake hold #1 on Turntable this Friday?",category:"MUSIC · SEASON 1",options:["YES — Asake stays #1","NO — Another artist takes over","TIE — Joint position"],votes:[312,187,44],correct:0},
  {id:2,text:"Will Burna Boy's new single chart higher than Davido this week?",category:"MUSIC · SEASON 1",options:["YES — Burna charts higher","NO — Davido holds stronger","Same chart position"],votes:[228,301,55],correct:1},
  {id:3,text:"Will Wizkid drop surprise content before Sunday?",category:"MUSIC · SEASON 1",options:["YES — Surprise incoming","NO — Nothing this week"],votes:[445,210],correct:0},
];

const LEADERS=[
  {rank:1,name:"Chukwuemeka O.",tier:"ORACLE",accuracy:"84.2%",preds:247,earnings:"₦142,500"},
  {rank:2,name:"Fatima A.",tier:"PROPHET",accuracy:"81.7%",preds:189,earnings:"₦98,200"},
  {rank:3,name:"Babajide K.",tier:"PROPHET",accuracy:"79.4%",preds:312,earnings:"₦87,600"},
  {rank:4,name:"Amara N.",tier:"SEER",accuracy:"76.1%",preds:156,earnings:"₦54,300"},
  {rank:5,name:"Tosin W.",tier:"SEER",accuracy:"74.8%",preds:201,earnings:"₦48,900"},
];

const SEASONS=[
  {num:"S01",name:"MUSIC",desc:"Turntable charts, Afrobeats predictions. 500 founding participants.",status:"live",icon:"🎵",color:"#00c8ff"},
  {num:"S02",name:"SPORTS",desc:"AFCON, FIFA World Cup qualifiers, NPFL match outcomes.",status:"next",icon:"⚽",color:"#f5c542"},
  {num:"S03",name:"ENTERTAINMENT",desc:"Pop culture, TV ratings, viral content predictions.",status:"upcoming",icon:"🎬",color:"#00ff9d"},
  {num:"S04",name:"ECONOMICS",desc:"Naira movement, CBN policy, commodity prices.",status:"upcoming",icon:"📈",color:"#c084fc"},
  {num:"S05",name:"POLITICS",desc:"2027 election cycle. Verified forecasting infrastructure.",status:"upcoming",icon:"🗳️",color:"#fb923c"},
];

const styles=`
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap');
  *,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
  :root{--black:#020408;--deep:#060d18;--surface:#0a1628;--card:#0d1f35;--border:rgba(0,200,255,0.12);--cyan:#00c8ff;--gold:#f5c542;--green:#00ff9d;--red:#ff4560;--text:#e8f4ff;--muted:#5a7a99;}
  html{scroll-behavior:smooth;}
  body{background:var(--black);color:var(--text);font-family:'Syne',sans-serif;overflow-x:hidden;}
  .grid-bg{position:fixed;inset:0;pointer-events:none;z-index:0;background-image:linear-gradient(rgba(0,200,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,255,0.025) 1px,transparent 1px);background-size:60px 60px;}
  nav{position:fixed;top:0;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:16px 48px;background:rgba(2,4,8,0.92);backdrop-filter:blur(24px);border-bottom:1px solid var(--border);}
  .nav-logo{font-family:'Bebas Neue',sans-serif;font-size:26px;letter-spacing:4px;color:var(--cyan);text-shadow:0 0 20px rgba(0,200,255,0.5);}
  .nav-logo span{color:var(--gold);}
  .nav-links{display:flex;gap:28px;list-style:none;}
  .nav-links a{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);text-decoration:none;transition:color 0.2s;}
  .nav-links a:hover{color:var(--cyan);}
  .nav-cta{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;padding:9px 22px;background:transparent;border:1px solid var(--cyan);color:var(--cyan);cursor:pointer;text-transform:uppercase;transition:all 0.2s;}
  .nav-cta:hover{background:var(--cyan);color:var(--black);box-shadow:0 0 20px rgba(0,200,255,0.4);}
  section{position:relative;z-index:1;padding:120px 48px 80px;}
  .section-tag{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:4px;text-transform:uppercase;color:var(--cyan);margin-bottom:16px;display:flex;align-items:center;gap:12px;}
  .section-tag::before{content:'';display:block;width:24px;height:1px;background:var(--cyan);}
  .section-title{font-family:'Bebas Neue',sans-serif;font-size:clamp(48px,6vw,80px);line-height:1;margin-bottom:16px;}
  .section-sub{font-size:15px;color:var(--muted);max-width:560px;line-height:1.7;margin-bottom:56px;}
  .hero{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding-top:160px;min-height:100vh;overflow:hidden;}
  .hero-eyebrow{font-family:'Space Mono',monospace;font-size:11px;letter-spacing:4px;text-transform:uppercase;color:var(--cyan);margin-bottom:24px;display:flex;align-items:center;gap:12px;animation:fadeUp .8s ease .2s both;}
  .hero-eyebrow::before{content:'';display:block;width:40px;height:1px;background:var(--cyan);box-shadow:0 0 8px var(--cyan);}
  .hero-title{font-family:'Bebas Neue',sans-serif;font-size:clamp(72px,10vw,140px);line-height:.92;letter-spacing:2px;margin-bottom:32px;}
  .hero-title .l1{color:var(--text);display:block;animation:fadeUp .8s ease .3s both;}
  .hero-title .l2{color:var(--cyan);text-shadow:0 0 40px rgba(0,200,255,.5);display:block;animation:fadeUp .8s ease .4s both;}
  .hero-title .l3{color:var(--gold);text-shadow:0 0 40px rgba(245,197,66,.5);display:block;animation:fadeUp .8s ease .5s both;}
  .hero-sub{max-width:560px;font-size:16px;line-height:1.7;color:var(--muted);margin-bottom:48px;animation:fadeUp .8s ease .6s both;}
  .hero-sub strong{color:var(--text);}
  .hero-stats{display:flex;gap:48px;margin-bottom:56px;animation:fadeUp .8s ease .7s both;flex-wrap:wrap;}
  .hero-stat-value{font-family:'Bebas Neue',sans-serif;font-size:52px;color:var(--cyan);line-height:1;text-shadow:0 0 20px rgba(0,200,255,.4);}
  .hero-stat-label{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-top:4px;}
  .hero-btns{display:flex;gap:16px;animation:fadeUp .8s ease .8s both;}
  .btn-primary{font-family:'Space Mono',monospace;font-size:12px;letter-spacing:2px;padding:16px 36px;background:var(--cyan);color:var(--black);border:none;cursor:pointer;text-transform:uppercase;font-weight:700;transition:all .2s;}
  .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(0,200,255,.4);}
  .btn-secondary{font-family:'Space Mono',monospace;font-size:12px;letter-spacing:2px;padding:16px 36px;background:transparent;color:var(--text);border:1px solid rgba(255,255,255,.15);cursor:pointer;text-transform:uppercase;transition:all .2s;}
  .btn-secondary:hover{border-color:var(--cyan);color:var(--cyan);}
  .ng-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(0,200,255,.05);border:1px solid rgba(0,200,255,.2);padding:6px 14px;margin-bottom:20px;animation:fadeUp .8s ease .1s both;}
  .ticker{background:var(--surface);border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:12px 0;overflow:hidden;}
  .ticker-inner{display:flex;gap:64px;animation:tickerScroll 25s linear infinite;white-space:nowrap;}
  @keyframes tickerScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
  .ticker-item{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);display:flex;align-items:center;gap:10px;}
  .ticker-dot{width:4px;height:4px;border-radius:50%;background:var(--cyan);}
  .layers-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;}
  .layer-card{background:var(--card);border:1px solid var(--border);padding:40px 32px;position:relative;overflow:hidden;transition:all .3s;cursor:default;height:100%;}
  .layer-card:hover{transform:translateY(-4px);}
  .layer-card.l1:hover{border-color:var(--cyan);box-shadow:0 20px 40px rgba(0,200,255,.1);}
  .layer-card.l2:hover{border-color:var(--gold);box-shadow:0 20px 40px rgba(245,197,66,.1);}
  .layer-card.l3:hover{border-color:var(--green);box-shadow:0 20px 40px rgba(0,255,157,.1);}
  .layer-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;}
  .layer-card.l1::before{background:linear-gradient(90deg,var(--cyan),#0066ff);}
  .layer-card.l2::before{background:linear-gradient(90deg,var(--gold),#ff8c00);}
  .layer-card.l3::before{background:linear-gradient(90deg,var(--green),#00aa6c);}
  .layer-num{font-family:'Bebas Neue',sans-serif;font-size:100px;line-height:1;opacity:.04;position:absolute;top:8px;right:16px;}
  .layer-name{font-family:'Bebas Neue',sans-serif;font-size:28px;letter-spacing:2px;margin-bottom:12px;margin-top:16px;}
  .layer-card.l1 .layer-name{color:var(--cyan);}
  .layer-card.l2 .layer-name{color:var(--gold);}
  .layer-card.l3 .layer-name{color:var(--green);}
  .layer-desc{font-size:13px;color:var(--muted);line-height:1.7;margin-bottom:20px;}
  .layer-features{list-style:none;display:flex;flex-direction:column;gap:8px;}
  .layer-features li{font-family:'Space Mono',monospace;font-size:11px;color:var(--text);opacity:.7;display:flex;align-items:center;gap:8px;}
  .layer-features li::before{content:'→';color:var(--cyan);font-size:10px;}
  .prediction-demo{background:var(--card);border:1px solid var(--border);max-width:820px;margin:0 auto;overflow:hidden;}
  .demo-header{background:var(--surface);padding:16px 24px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);}
  .demo-title{font-family:'Space Mono',monospace;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--cyan);}
  .live-badge{display:flex;align-items:center;gap:6px;font-family:'Space Mono',monospace;font-size:10px;color:var(--green);}
  .live-dot{width:6px;height:6px;border-radius:50%;background:var(--green);box-shadow:0 0 8px var(--green);animation:livePulse 1.5s infinite;}
  @keyframes livePulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}
  .demo-body{padding:32px;}
  .demo-question{font-size:18px;font-weight:700;color:var(--text);margin-bottom:8px;line-height:1.4;}
  .demo-meta{font-family:'Space Mono',monospace;font-size:10px;color:var(--muted);letter-spacing:1px;margin-bottom:28px;}
  .prediction-options{display:flex;flex-direction:column;gap:12px;margin-bottom:28px;}
  .pred-option{background:var(--surface);border:1px solid var(--border);padding:16px 20px;cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:space-between;position:relative;overflow:hidden;}
  .pred-option:hover{border-color:var(--cyan);transform:translateX(4px);}
  .pred-option.selected{border-color:var(--cyan);background:rgba(0,200,255,.05);}
  .pred-option.correct{border-color:var(--green);background:rgba(0,255,157,.05);}
  .pred-option.wrong{border-color:var(--red);opacity:.5;}
  .pred-fill{position:absolute;left:0;top:0;bottom:0;background:rgba(0,200,255,.06);transition:width .8s ease;}
  .pred-label{font-weight:600;font-size:14px;position:relative;z-index:1;}
  .pred-pct{font-family:'Space Mono',monospace;font-size:13px;color:var(--cyan);position:relative;z-index:1;}
  .pred-count{font-family:'Space Mono',monospace;font-size:10px;color:var(--muted);position:relative;z-index:1;margin-top:2px;text-align:right;}
  .demo-submit{width:100%;font-family:'Space Mono',monospace;font-size:12px;letter-spacing:2px;padding:16px;background:var(--cyan);color:var(--black);border:none;cursor:pointer;text-transform:uppercase;font-weight:700;transition:all .2s;margin-bottom:24px;}
  .demo-submit:hover:not(:disabled){background:var(--text);box-shadow:0 0 20px rgba(0,200,255,.4);}
  .demo-submit:disabled{opacity:.4;cursor:not-allowed;}
  .reward-banner{background:rgba(0,255,157,.08);border:1px solid rgba(0,255,157,.2);padding:16px 20px;display:flex;align-items:center;justify-content:space-between;animation:rewardIn .5s ease;}
  @keyframes rewardIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
  .reward-text{font-family:'Space Mono',monospace;font-size:12px;color:var(--green);letter-spacing:1px;}
  .reward-amount{font-family:'Bebas Neue',sans-serif;font-size:32px;color:var(--gold);text-shadow:0 0 12px rgba(245,197,66,.4);}
  .blockchain-badge{display:flex;align-items:center;gap:6px;font-family:'Space Mono',monospace;font-size:9px;color:var(--muted);margin-top:10px;}
  .leaderboard{background:var(--card);border:1px solid var(--border);overflow:hidden;max-width:720px;}
  .lb-header{background:var(--surface);padding:14px 24px;display:grid;grid-template-columns:48px 1fr auto auto auto;gap:16px;font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);border-bottom:1px solid var(--border);}
  .lb-row{padding:16px 24px;display:grid;grid-template-columns:48px 1fr auto auto auto;gap:16px;align-items:center;border-bottom:1px solid rgba(255,255,255,.03);transition:background .15s;}
  .lb-row:hover{background:rgba(0,200,255,.03);}
  .lb-row.top1{background:rgba(245,197,66,.04);}
  .lb-rank{font-family:'Bebas Neue',sans-serif;font-size:22px;color:var(--muted);}
  .lb-row.top1 .lb-rank{color:var(--gold);text-shadow:0 0 10px rgba(245,197,66,.4);}
  .lb-row.top2 .lb-rank{color:rgba(200,200,200,.6);}
  .lb-row.top3 .lb-rank{color:rgba(180,120,60,.7);}
  .lb-name{font-weight:600;font-size:14px;}
  .lb-tier{font-family:'Space Mono',monospace;font-size:9px;color:var(--cyan);letter-spacing:1px;margin-top:3px;}
  .lb-accuracy{font-family:'Space Mono',monospace;font-size:13px;color:var(--green);text-align:right;}
  .lb-preds{font-family:'Space Mono',monospace;font-size:11px;color:var(--muted);text-align:right;}
  .lb-earnings{font-family:'Space Mono',monospace;font-size:12px;color:var(--gold);text-align:right;}
  .market-grid{display:grid;grid-template-columns:1.2fr 1fr;gap:2px;margin-top:48px;}
  .market-main{background:var(--card);border:1px solid var(--border);padding:40px;}
  .market-sidebar{display:flex;flex-direction:column;gap:2px;}
  .market-card{background:var(--card);border:1px solid var(--border);padding:28px 32px;flex:1;transition:all .2s;}
  .market-card:hover{border-color:var(--gold);transform:translateX(4px);}
  .market-card-label{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:8px;}
  .market-card-value{font-family:'Bebas Neue',sans-serif;font-size:44px;color:var(--gold);line-height:1;text-shadow:0 0 20px rgba(245,197,66,.3);}
  .market-card-sub{font-size:13px;color:var(--muted);margin-top:6px;}
  .tam-bars{display:flex;flex-direction:column;gap:20px;margin-top:24px;}
  .tam-label{display:flex;justify-content:space-between;font-family:'Space Mono',monospace;font-size:11px;color:var(--text);margin-bottom:8px;}
  .tam-track{height:8px;background:rgba(255,255,255,.05);overflow:hidden;}
  .tam-fill{height:100%;transition:width 1.5s ease;}
  .tam-fill.tam{background:linear-gradient(90deg,var(--cyan),#0066ff);box-shadow:0 0 8px var(--cyan);}
  .tam-fill.sam{background:linear-gradient(90deg,var(--gold),#ff8c00);box-shadow:0 0 8px var(--gold);}
  .tam-fill.som{background:linear-gradient(90deg,var(--green),#00aa6c);box-shadow:0 0 8px var(--green);}
  .mini-chart{display:flex;align-items:flex-end;gap:4px;height:60px;margin-top:16px;}
  .bar{flex:1;background:var(--cyan);opacity:.4;transition:all .3s;border-radius:2px 2px 0 0;}
  .bar:hover{opacity:1;}
  .bar.highlight{opacity:.9;background:var(--gold);}
  .revenue-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:2px;margin-top:32px;}
  .rev-card{background:var(--card);border:1px solid var(--border);padding:28px;transition:all .25s;height:100%;}
  .rev-card:hover{border-color:var(--cyan);transform:translateY(-3px);box-shadow:0 12px 30px rgba(0,0,0,.3);}
  .rev-icon{font-size:28px;margin-bottom:12px;}
  .rev-title{font-size:15px;font-weight:700;margin-bottom:6px;}
  .rev-desc{font-size:13px;color:var(--muted);line-height:1.6;}
  .rev-price{font-family:'Space Mono',monospace;font-size:11px;color:var(--gold);margin-top:12px;}
  .roadmap{display:flex;gap:0;margin-top:48px;overflow-x:auto;padding-bottom:16px;}
  .season{flex:1;min-width:180px;border:1px solid var(--border);border-right:none;padding:32px 24px;position:relative;cursor:pointer;transition:all .25s;background:var(--card);overflow:hidden;}
  .season:last-child{border-right:1px solid var(--border);}
  .season:hover,.season.active{transform:translateY(-4px);box-shadow:0 8px 30px rgba(0,0,0,.3);z-index:2;}
  .season-num{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;color:var(--muted);margin-bottom:12px;text-transform:uppercase;}
  .season-icon{font-size:32px;margin-bottom:12px;display:inline-block;animation:sFloat 3s ease-in-out infinite;}
  @keyframes sFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .season-name{font-family:'Bebas Neue',sans-serif;font-size:24px;letter-spacing:2px;margin-bottom:8px;}
  .season-desc{font-size:12px;color:var(--muted);line-height:1.6;margin-bottom:16px;}
  .season-status{font-family:'Space Mono',monospace;font-size:9px;letter-spacing:2px;text-transform:uppercase;padding:4px 10px;display:inline-block;}
  .status-live{color:var(--green);border:1px solid rgba(0,255,157,.3);background:rgba(0,255,157,.05);}
  .status-next{color:var(--cyan);border:1px solid rgba(0,200,255,.3);background:rgba(0,200,255,.05);}
  .status-upcoming{color:var(--muted);border:1px solid rgba(90,122,153,.3);}
  .journey-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:2px;margin-top:48px;}
  .journey-step{background:var(--card);border:1px solid var(--border);padding:32px 24px;position:relative;transition:all .25s;height:100%;}
  .journey-step:hover{transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,0,0,.3);}
  .journey-arrow{position:absolute;right:-14px;top:50%;transform:translateY(-50%);width:28px;height:28px;background:var(--surface);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--cyan);z-index:3;}
  .journey-step:last-child .journey-arrow{display:none;}
  .journey-step-num{font-family:'Bebas Neue',sans-serif;font-size:60px;line-height:1;opacity:.06;color:var(--gold);position:absolute;top:12px;right:16px;}
  .journey-title{font-size:15px;font-weight:700;margin-bottom:8px;margin-top:12px;}
  .journey-desc{font-size:13px;color:var(--muted);line-height:1.6;}
  .wa-section{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;}
  .wa-phone{position:relative;width:320px;margin:0 auto;}
  .wa-frame{background:#111b21;border-radius:36px;overflow:hidden;border:8px solid #1a1a2e;box-shadow:0 40px 80px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.05),0 0 60px rgba(0,200,255,.12);}
  .wa-status-bar{background:#111b21;padding:10px 20px 6px;display:flex;justify-content:space-between;align-items:center;font-size:11px;color:rgba(255,255,255,.7);font-family:'Space Mono',monospace;}
  .wa-header{background:#202c33;padding:10px 16px;display:flex;align-items:center;gap:12px;border-bottom:1px solid rgba(255,255,255,.05);}
  .wa-avatar{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#00c8ff,#0066ff);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;animation:avGlow 3s ease-in-out infinite;}
  @keyframes avGlow{0%,100%{box-shadow:0 0 8px rgba(0,200,255,.3)}50%{box-shadow:0 0 20px rgba(0,200,255,.7)}}
  .wa-contact-name{font-size:14px;font-weight:600;color:#e9edef;font-family:'Syne',sans-serif;}
  .wa-contact-status{font-size:11px;color:#00a884;font-family:'Space Mono',monospace;}
  .wa-body{background:#0b141a;min-height:380px;padding:12px;display:flex;flex-direction:column;gap:8px;overflow-y:auto;max-height:380px;}
  .wa-msg{max-width:85%;padding:8px 12px 6px;border-radius:8px;font-size:13px;line-height:1.5;animation:msgIn .3s ease;}
  @keyframes msgIn{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
  .wa-msg.incoming{background:#202c33;color:#e9edef;border-radius:0 8px 8px 8px;align-self:flex-start;}
  .wa-msg.outgoing{background:#005c4b;color:#e9edef;border-radius:8px 0 8px 8px;align-self:flex-end;}
  .wa-msg-time{font-size:10px;color:rgba(255,255,255,.4);text-align:right;margin-top:2px;font-family:'Space Mono',monospace;display:flex;align-items:center;justify-content:flex-end;gap:3px;}
  .wa-msg.incoming .wa-msg-time{justify-content:flex-start;}
  .wa-ticks{color:#53bdeb;font-size:12px;}
  .wa-typing{background:#202c33;border-radius:0 8px 8px 8px;padding:10px 14px;display:flex;gap:4px;align-items:center;width:60px;align-self:flex-start;}
  .wa-typing span{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.4);animation:typeDot 1.2s infinite;}
  .wa-typing span:nth-child(2){animation-delay:.2s;}
  .wa-typing span:nth-child(3){animation-delay:.4s;}
  @keyframes typeDot{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-5px);opacity:1}}
  .wa-input-bar{background:#202c33;padding:8px 12px;display:flex;align-items:center;gap:10px;border-top:1px solid rgba(255,255,255,.05);}
  .wa-input{flex:1;background:#2a3942;border:none;border-radius:24px;padding:8px 16px;font-size:13px;color:#e9edef;font-family:'Syne',sans-serif;outline:none;}
  .wa-input::placeholder{color:rgba(255,255,255,.3);}
  .wa-send{width:36px;height:36px;border-radius:50%;background:#00a884;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;transition:all .2s;flex-shrink:0;}
  .wa-send:hover{background:#00c89a;transform:scale(1.1);}
  .wa-send:disabled{background:#2a3942;cursor:not-allowed;opacity:.5;}
  .wa-quick-replies{display:flex;flex-wrap:wrap;gap:8px;padding:8px 12px;background:#111b21;border-top:1px solid rgba(255,255,255,.04);}
  .wa-quick-btn{background:#2a3942;border:1px solid rgba(0,200,255,.2);border-radius:16px;padding:6px 14px;font-size:12px;color:#00c8ff;cursor:pointer;font-family:'Space Mono',monospace;transition:all .15s;white-space:nowrap;}
  .wa-quick-btn:hover{background:rgba(0,200,255,.1);transform:translateY(-1px);}
  .wa-replay-btn{width:100%;background:transparent;border:1px solid rgba(255,255,255,.1);padding:10px;color:rgba(255,255,255,.4);font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;cursor:pointer;text-transform:uppercase;transition:all .2s;}
  .wa-replay-btn:hover{color:var(--cyan);border-color:var(--cyan);}
  .cta-section{background:var(--surface);border-top:1px solid var(--border);text-align:center;padding:120px 48px;position:relative;overflow:hidden;}
  .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,200,255,.06) 0%,transparent 70%);}
  .cta-title{font-family:'Bebas Neue',sans-serif;font-size:clamp(52px,8vw,100px);line-height:1;margin-bottom:24px;position:relative;z-index:1;}
  .cta-title span{color:var(--cyan);}
  .cta-sub{font-size:16px;color:var(--muted);max-width:480px;margin:0 auto 48px;line-height:1.7;position:relative;z-index:1;}
  .cta-btns{display:flex;gap:16px;justify-content:center;position:relative;z-index:1;flex-wrap:wrap;}
  .seed-ask{background:var(--card);border:1px solid var(--border);padding:32px 40px;max-width:480px;margin:48px auto 0;position:relative;z-index:1;}
  .seed-ask-label{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:var(--cyan);margin-bottom:8px;}
  .seed-ask-amount{font-family:'Bebas Neue',sans-serif;font-size:64px;color:var(--gold);line-height:1;text-shadow:0 0 20px rgba(245,197,66,.4);margin-bottom:12px;animation:goldGlow 3s ease-in-out infinite;}
  @keyframes goldGlow{0%,100%{text-shadow:0 0 20px rgba(245,197,66,.4)}50%{text-shadow:0 0 50px rgba(245,197,66,.8)}}
  .seed-ask-desc{font-size:14px;color:var(--muted);line-height:1.6;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
  @media(max-width:768px){
    nav{padding:16px 20px;}
    .nav-links{display:none;}
    section{padding:100px 20px 60px;}
    .layers-grid,.market-grid,.revenue-grid,.journey-steps{grid-template-columns:1fr;}
    .hero-stats{gap:24px;}
    .cta-btns{flex-direction:column;align-items:center;}
    .roadmap{flex-direction:column;}
    .season{border-right:1px solid var(--border);border-bottom:none;}
    .season:last-child{border-bottom:1px solid var(--border);}
    .lb-header,.lb-row{grid-template-columns:40px 1fr auto auto;}
    .lb-preds{display:none;}
    .wa-section{grid-template-columns:1fr;gap:40px;}
    .wa-phone{width:280px;}
  }
`;

function TamBar({ label, value, pct, color, delay }) {
  const [width, setWidth] = useState(0);
  const [ref, visible] = useScrollReveal(0.2);
  useEffect(() => { if(visible) setTimeout(()=>setWidth(pct), delay); }, [visible, pct, delay]);
  const colors = {tam:"var(--cyan)",sam:"var(--gold)",som:"var(--green)"};
  return (
    <div ref={ref}>
      <div className="tam-label"><span>{label}</span><span style={{color:colors[color]}}>{value}</span></div>
      <div className="tam-track"><div className={`tam-fill ${color}`} style={{width:`${width}%`}}/></div>
    </div>
  );
}

function PredictionDemo() {
  const [qIndex,setQIndex]=useState(0);
  const [selected,setSelected]=useState(null);
  const [submitted,setSubmitted]=useState(false);
  const [showReward,setShowReward]=useState(false);
  const q=QUESTIONS[qIndex];
  const total=q.votes.reduce((a,b)=>a+b,0);
  const handleSelect=(i)=>{if(!submitted)setSelected(i);};
  const handleSubmit=()=>{if(selected===null)return;setSubmitted(true);setTimeout(()=>setShowReward(true),600);};
  const handleNext=()=>{setQIndex((qIndex+1)%QUESTIONS.length);setSelected(null);setSubmitted(false);setShowReward(false);};
  const isCorrect=submitted&&selected===q.correct;
  return (
    <div className="prediction-demo">
      <div className="demo-header">
        <span className="demo-title">LIVE PREDICTION — TRY IT</span>
        <span className="live-badge"><span className="live-dot"/>LIVE · SEASON 1</span>
      </div>
      <div className="demo-body">
        <div className="demo-question">{q.text}</div>
        <div className="demo-meta">{q.category} · {total+1} PARTICIPANTS · SETTLES FRIDAY</div>
        <div className="prediction-options">
          {q.options.map((opt,i)=>{
            const pct=Math.round((q.votes[i]/total)*100);
            let cls="pred-option";
            if(selected===i)cls+=" selected";
            if(submitted&&i===q.correct)cls+=" correct";
            if(submitted&&selected===i&&i!==q.correct)cls+=" wrong";
            return (
              <div key={i} className={cls} onClick={()=>handleSelect(i)}>
                {submitted&&<div className="pred-fill" style={{width:`${pct}%`}}/>}
                <div>
                  <div className="pred-label">{opt}</div>
                  {submitted&&<div className="pred-count">{q.votes[i].toLocaleString()} predictions</div>}
                </div>
                <div>{submitted?<span className="pred-pct">{pct}%</span>:selected===i&&<span style={{color:"var(--cyan)",fontSize:16}}>●</span>}</div>
              </div>
            );
          })}
        </div>
        {!submitted
          ?<button className="demo-submit" onClick={handleSubmit} disabled={selected===null}>SUBMIT PREDICTION — EARN ₦1,000</button>
          :<button className="demo-submit" onClick={handleNext}>NEXT PREDICTION →</button>
        }
        {showReward&&(
          <div>
            <div className="reward-banner">
              <div>
                <div className="reward-text">{isCorrect?"✓ CORRECT — BONUS EARNED":"✗ PREDICTION LOGGED — BASE REWARD"}</div>
                <div className="reward-text" style={{opacity:.6,fontSize:10,marginTop:4}}>Accuracy record updated on Solana blockchain</div>
              </div>
              <div className="reward-amount">{isCorrect?"₦2,400":"₦1,000"}</div>
            </div>
            <div className="blockchain-badge"><span>🔗</span><span>TIMESTAMPED · 0x8f4a...3c2e · SOLANA MAINNET · IMMUTABLE</span></div>
          </div>
        )}
      </div>
    </div>
  );
}

const WA_SCRIPT=[
  {type:"incoming",text:"🎵 *NEW AGE PREDICTION — SEASON 1*\n\nWill Asake hold #1 on Turntable this Friday?\n\nReply with:\n*A* — Yes, Asake stays #1\n*B* — No, someone takes over\n*C* — It's a tie\n\n_Reply now to earn ₦1,000 instantly_ 🔥",delay:800},
  {type:"typing",delay:2200},
  {type:"outgoing",text:"A",delay:3200},
  {type:"typing",delay:4000},
  {type:"incoming",text:"✅ *Prediction received!*\n\n*Your pick:* Asake holds #1\n*Reward:* ₦1,000 sent ✓\n\n🔗 Logged on Solana blockchain\n_Record: 0x8f4a...3c2e_\n\n📊 Current votes:\nA — 58% (312 players)\nB — 35% (187 players)\nC — 7% (44 players)\n\n_Results settle Friday. Correct = bonus! 🏆_",delay:5200},
];
const WA_RESULT={type:"incoming",text:"🏆 *PREDICTION SETTLED — SEASON 1*\n\n*Result:* Asake holds #1 ✅\n\n*You were RIGHT!*\n*Bonus earned:* ₦1,400\n*Total:* ₦2,400\n\n📈 Accuracy: 84.2% (↑ rank)\n🎖️ Tier: *SEER → PROPHET*\n\n_Next prediction drops Monday_ 🔮"};

function WhatsAppSim() {
  const [messages,setMessages]=useState([]);
  const [showTyping,setShowTyping]=useState(false);
  const [phase,setPhase]=useState("autoplay");
  const [inputVal,setInputVal]=useState("");
  const [userSent,setUserSent]=useState(false);
  const bodyRef=useRef(null);
  const timerRefs=useRef([]);
  const scrollToBottom=()=>{if(bodyRef.current)bodyRef.current.scrollTop=bodyRef.current.scrollHeight;};
  useEffect(()=>{scrollToBottom();},[messages,showTyping]);
  const clearTimers=()=>{timerRefs.current.forEach(clearTimeout);timerRefs.current=[];};
  const runAutoplay=useCallback(()=>{
    clearTimers();setMessages([]);setShowTyping(false);setPhase("autoplay");setUserSent(false);setInputVal("");
    WA_SCRIPT.forEach((item,i)=>{
      if(item.type==="typing"){
        timerRefs.current.push(setTimeout(()=>setShowTyping(true),item.delay));
        timerRefs.current.push(setTimeout(()=>setShowTyping(false),item.delay+900));
      } else {
        timerRefs.current.push(setTimeout(()=>{
          setMessages(prev=>[...prev,item]);
          if(i===WA_SCRIPT.length-1)setTimeout(()=>setPhase("interactive"),600);
        },item.delay));
      }
    });
  },[]);
  useEffect(()=>{runAutoplay();return()=>clearTimers();},[]);
  const handleSend=(text)=>{
    const msg=text||inputVal.trim();if(!msg||userSent)return;
    setMessages(prev=>[...prev,{type:"outgoing",text:msg}]);
    setUserSent(true);setInputVal("");setShowTyping(true);
    timerRefs.current.push(setTimeout(()=>{setShowTyping(false);setMessages(prev=>[...prev,WA_RESULT]);setPhase("settled");},1800));
  };
  const now=new Date();
  const timeStr=`${now.getHours().toString().padStart(2,"0")}:${now.getMinutes().toString().padStart(2,"0")}`;
  const formatMsg=(text)=>text.split("\n").map((line,i)=>{
    const html=line.replace(/\*(.*?)\*/g,"<strong>$1</strong>").replace(/_(.*?)_/g,"<em style='color:rgba(255,255,255,0.5)'>$1</em>");
    return <div key={i} dangerouslySetInnerHTML={{__html:html||"&nbsp;"}}/>;
  });
  return (
    <div className="wa-phone">
      <div className="wa-frame">
        <div className="wa-status-bar"><span>{timeStr}</span><span>📶 ✦ 🔋</span></div>
        <div className="wa-header">
          <div className="wa-avatar">🔮</div>
          <div>
            <div className="wa-contact-name">New Age Bot</div>
            <div className="wa-contact-status">{phase==="autoplay"?"typing...":"online"}</div>
          </div>
        </div>
        <div className="wa-body" ref={bodyRef}>
          {messages.map((msg,i)=>(
            <div key={i} className={`wa-msg ${msg.type}`}>
              {formatMsg(msg.text)}
              <div className="wa-msg-time">{timeStr}{msg.type==="outgoing"&&<span className="wa-ticks">✓✓</span>}</div>
            </div>
          ))}
          {showTyping&&<div className="wa-typing"><span/><span/><span/></div>}
        </div>
        {phase==="interactive"&&!userSent&&(
          <div className="wa-quick-replies">
            {["A — Asake stays 🔥","B — Someone takes over","C — It's a tie"].map((opt,i)=>(
              <button key={i} className="wa-quick-btn" onClick={()=>handleSend(opt.split(" — ")[0])}>{opt}</button>
            ))}
          </div>
        )}
        <div className="wa-input-bar">
          <input className="wa-input"
            placeholder={phase==="autoplay"?"Waiting...":phase==="settled"?"Prediction settled ✓":"Type your vote..."}
            value={inputVal} onChange={e=>setInputVal(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&handleSend()}
            disabled={phase==="autoplay"||phase==="settled"||userSent}
          />
          <button className="wa-send" onClick={()=>handleSend()} disabled={phase==="autoplay"||phase==="settled"||userSent||!inputVal.trim()}>➤</button>
        </div>
        {phase==="settled"&&<button className="wa-replay-btn" onClick={runAutoplay}>↺ REPLAY DEMO</button>}
      </div>
    </div>
  );
}

export default function NewAgeDemo() {
  const [activeSeason,setActiveSeason]=useState(0);
  const scrollTo=(id)=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"});
  const tickerItems=["48,000 SUBSCRIBERS","SOLANA BLOCKCHAIN","VERIFIED PREDICTIONS","MUSIC → SPORTS → POLITICS","SEED ROUND · $750K","2027 ELECTION READY","TURNTABLE VERIFIED","NAIRA REWARDS","NIGERIA · EST. 2022"];

  return (
    <>
      <style>{styles}</style>
      <div className="grid-bg"/>

      <nav>
        <div className="nav-logo">NEW <span>AGE</span></div>
        <ul className="nav-links">
          {[["how","How It Works"],["demo","Live Demo"],["whatsapp","WhatsApp"],["market","Market"],["journey","Journey"],["roadmap","Roadmap"]].map(([id,label])=>(
            <li key={id}><a href="#" onClick={e=>{e.preventDefault();scrollTo(id);}}>{label}</a></li>
          ))}
        </ul>
        <button className="nav-cta" onClick={()=>scrollTo("invest")}>Invest</button>
      </nav>

      {/* ── HERO ── */}
      <section className="hero" id="hero" style={{background:"var(--black)"}}>
        <ParticleField count={50}/>
        <div className="ng-badge">
          <span style={{display:"flex",gap:2}}>
            <span style={{width:10,height:14,background:"#008751",display:"block"}}/>
            <span style={{width:10,height:14,background:"white",display:"block"}}/>
            <span style={{width:10,height:14,background:"#008751",display:"block"}}/>
          </span>
          <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:2,textTransform:"uppercase",color:"var(--muted)"}}>Nigeria · Prediction Intelligence · Est. 2022</span>
        </div>
        <div className="hero-eyebrow">Nigeria's National Prediction Intelligence Network</div>
        <div className="hero-title">
          <span className="l1">WHO DECIDES</span>
          <span className="l2">ELECTIONS?</span>
          <span className="l3">DATA DOES.</span>
        </div>
        <p className="hero-sub">New Age is a <strong>national prediction intelligence network</strong> built on top of a verified Nigerian community — delivering real-time crowd intelligence that campaigns, brands, and institutions pay for.</p>
        <div className="hero-stats">
          {[{val:48,suf:"K",label:"YouTube Subscribers"},{val:2,suf:" Yrs",label:"Community Proof"},{val:100,suf:"%",label:"Blockchain Verified"}].map(s=>(
            <div key={s.label}>
              <div className="hero-stat-value"><AnimatedCounter end={s.val} suffix={s.suf}/></div>
              <div className="hero-stat-label">{s.label}</div>
            </div>
          ))}
          <div><div className="hero-stat-value" style={{color:"var(--gold)"}}>2027</div><div className="hero-stat-label">Election Runway</div></div>
        </div>
        <div className="hero-btns">
          <button className="btn-primary" onClick={()=>scrollTo("demo")}>Try Live Demo</button>
          <button className="btn-secondary" onClick={()=>scrollTo("invest")}>Seed Round →</button>
        </div>
        <div style={{position:"absolute",right:"4%",top:"50%",transform:"translateY(-50%)",opacity:.9,pointerEvents:"none",width:"clamp(280px,35vw,440px)"}}>
          <NigeriaMap/>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-inner">
          {[...tickerItems,...tickerItems].map((item,i)=>(
            <div key={i} className="ticker-item"><span className="ticker-dot"/>{item}</div>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section id="how" style={{background:"var(--deep)"}}>
        <ParticleField count={20}/>
        <Reveal><div className="section-tag">Architecture</div></Reveal>
        <Reveal delay={.1}><div className="section-title">THREE LAYERS.<br/><span style={{color:"var(--cyan)"}}>ONE MOAT.</span></div></Reveal>
        <Reveal delay={.2}><div className="section-sub">Remove any one layer and the other two fail. That interdependency is the product.</div></Reveal>
        <div className="layers-grid">
          {[
            {cls:"l1",icon:"🎮",color:"var(--cyan)",name:"THE GAME",desc:"WhatsApp predictions with instant Naira rewards. No app. No account. Just the infrastructure already in their hands.",features:["WhatsApp webhook — zero friction entry","₦1,000 reward just for participating","Bonus earnings for correct predictions","Public accuracy record compounds over time","Tiers: Newcomer → Seer → Prophet → Oracle"]},
            {cls:"l2",icon:"🧠",color:"var(--gold)",name:"INTELLIGENCE ENGINE",desc:"Every prediction aggregated, timestamped on Solana, cross-referenced against named public sources. New Age never decides who was right. The record does.",features:["Solana blockchain timestamping","Turntable verifies music outcomes","CBN verifies economic outcomes","INEC verifies election results","Verified intelligence sold to institutions"]},
            {cls:"l3",icon:"📺",color:"var(--green)",name:"MEDIA NETWORK",desc:"YouTube as home base. TikTok as acquisition funnel. X for institutional and press visibility.",features:["48K YouTube subscribers — 2 years earned","15,000 views on Wizkid 'Mado' content","11,000 views Davido × Odumodu Black","TikTok acquisition funnel — youth native","X for Channels TV & press citations"]},
          ].map((card,i)=>(
            <Reveal key={card.name} delay={i*.15}>
              <div className={`layer-card ${card.cls}`}>
                <div className="layer-num">{String(i+1).padStart(2,"0")}</div>
                <PulseIcon icon={card.icon} color={card.color} size={52}/>
                <div className="layer-name">{card.name}</div>
                <div className="layer-desc">{card.desc}</div>
                <DataFlowLine/>
                <ul className="layer-features">{card.features.map(f=><li key={f}>{f}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── DEMO ── */}
      <section id="demo">
        <Reveal><div className="section-tag">Interactive Demo</div></Reveal>
        <Reveal delay={.1}><div className="section-title">MAKE YOUR<br/><span style={{color:"var(--cyan)"}}>PREDICTION.</span></div></Reveal>
        <Reveal delay={.2}><div className="section-sub">This is what 48,000 subscribers experience every week. Submit a prediction, earn Naira, build your record — timestamped forever on blockchain.</div></Reveal>
        <Reveal delay={.3}><PredictionDemo/></Reveal>
        <div style={{marginTop:64}}>
          <Reveal><div className="section-tag" style={{marginBottom:24}}>Accuracy Leaderboard</div></Reveal>
          <Reveal delay={.1}>
            <div className="leaderboard">
              <div className="lb-header"><span>#</span><span>Predictor</span><span>Accuracy</span><span>Predictions</span><span>Earnings</span></div>
              {LEADERS.map(l=>(
                <div key={l.rank} className={`lb-row top${l.rank}`}>
                  <div className="lb-rank">{l.rank}</div>
                  <div><div className="lb-name">{l.name}</div><div className="lb-tier">{l.tier}</div></div>
                  <div className="lb-accuracy">{l.accuracy}</div>
                  <div className="lb-preds">{l.preds}</div>
                  <div className="lb-earnings">{l.earnings}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── WHATSAPP ── */}
      <section id="whatsapp" className="wa-section" style={{padding:"100px 48px",background:"var(--deep)"}}>
        <div>
          <Reveal><div className="section-tag">Zero Friction Entry</div></Reveal>
          <Reveal delay={.1}><div className="section-title">NO APP.<br/><span style={{color:"var(--gold)"}}>JUST WHATSAPP.</span></div></Reveal>
          <Reveal delay={.2}><div className="section-sub">Nigerian youth already have everything they need. New Age meets them where they are.</div></Reveal>
          <div style={{display:"flex",flexDirection:"column",gap:20}}>
            {[
              {icon:"📲",label:"Question Arrives",desc:"Culturally timed prediction drops directly in WhatsApp",color:"#00c8ff"},
              {icon:"💬",label:"One Reply",desc:"Text or voice note — no signup, no friction, no download",color:"#f5c542"},
              {icon:"⚡",label:"Instant ₦1,000",desc:"Naira reward sent immediately just for participating",color:"#00ff9d"},
              {icon:"🔗",label:"Blockchain Logged",desc:"Prediction timestamped on Solana — public, permanent, yours",color:"#c084fc"},
            ].map((s,i)=>(
              <Reveal key={s.label} delay={i*.1} direction="left">
                <div style={{display:"flex",gap:16,alignItems:"flex-start"}}>
                  <PulseIcon icon={s.icon} color={s.color} size={44}/>
                  <div style={{paddingTop:8}}>
                    <div style={{fontWeight:700,fontSize:15,color:"var(--text)",marginBottom:4}}>{s.label}</div>
                    <div style={{fontSize:13,color:"var(--muted)"}}>{s.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={.5}>
            <div style={{marginTop:32,padding:"20px 24px",background:"var(--card)",border:"1px solid var(--border)",borderLeft:"3px solid var(--gold)"}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:11,color:"var(--gold)",letterSpacing:1,marginBottom:8,textTransform:"uppercase"}}>The Key Insight</div>
              <div style={{fontSize:13,color:"var(--muted)",lineHeight:1.7}}>Any platform can build a WhatsApp webhook. What can't be copied is <strong style={{color:"var(--text)"}}>two years of community trust</strong> and a verified accuracy record growing stronger every season.</div>
            </div>
          </Reveal>
        </div>
        <Reveal direction="right" delay={.2}><WhatsAppSim/></Reveal>
      </section>

      {/* ── MARKET ── */}
      <section id="market">
        <ParticleField count={25}/>
        <Reveal><div className="section-tag">Market Opportunity</div></Reveal>
        <Reveal delay={.1}><div className="section-title">THE INTELLIGENCE<br/><span style={{color:"var(--gold)"}}>MARKET IS REAL.</span></div></Reveal>
        <Reveal delay={.2}><div className="section-sub">Campaigns spend millions on unreliable polls. New Age replaces opinion with verified, timestamped, crowd-sourced accuracy.</div></Reveal>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:48,marginBottom:64,alignItems:"center"}}>
          <Reveal direction="left" delay={.1}>
            <NigeriaMap/>
            <div style={{textAlign:"center",marginTop:16,fontFamily:"'Space Mono',monospace",fontSize:10,color:"var(--muted)",letterSpacing:3,textTransform:"uppercase"}}>Coverage · All 36 States + FCT</div>
          </Reveal>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {[
              {label:"Nigerian Internet Users",value:"87M+",color:"var(--cyan)"},
              {label:"Youth Aged 18–35 Online",value:"54M",color:"var(--gold)"},
              {label:"WhatsApp Penetration",value:"92%",color:"var(--green)"},
              {label:"2027 Election Campaign Spend",value:"$1.2B",color:"#c084fc"},
            ].map((stat,i)=>(
              <Reveal key={stat.label} delay={i*.1} direction="right">
                <div style={{background:"var(--card)",border:"1px solid var(--border)",borderLeft:`3px solid ${stat.color}`,padding:"18px 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:11,color:"var(--muted)",letterSpacing:1,textTransform:"uppercase"}}>{stat.label}</div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:36,color:stat.color,textShadow:`0 0 16px ${stat.color}50`}}>{stat.value}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="market-grid">
          <Reveal direction="left">
            <div className="market-main">
              <div style={{marginBottom:8,color:"var(--muted)",fontSize:12,fontFamily:"'Space Mono',monospace",letterSpacing:2,textTransform:"uppercase"}}>Nigeria Political Intelligence Market</div>
              <div className="tam-bars">
                <TamBar label="TAM — Total Addressable" value="$2.4B" pct={100} color="tam" delay={200}/>
                <TamBar label="SAM — Serviceable Addressable" value="$480M" pct={65} color="sam" delay={400}/>
                <TamBar label="SOM — Serviceable Obtainable" value="$48M" pct={30} color="som" delay={600}/>
              </div>
              <div style={{marginTop:40,borderTop:"1px solid var(--border)",paddingTop:32}}>
                <div style={{color:"var(--muted)",fontSize:12,fontFamily:"'Space Mono',monospace",letterSpacing:2,marginBottom:16,textTransform:"uppercase"}}>Community Growth · Monthly Views</div>
                <div className="mini-chart">
                  {[30,35,28,42,38,55,62,70,68,85,90,100].map((h,i)=>(
                    <div key={i} className={`bar ${i>=10?"highlight":""}`} style={{height:`${h}%`}}/>
                  ))}
                </div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"var(--muted)",marginTop:8}}>JAN — DEC 2024 · YOUTUBE</div>
              </div>
            </div>
          </Reveal>
          <div className="market-sidebar">
            {[
              {label:"Nigerian Youth Online",value:"87M+",sub:"Nigerians aged 18–35 with internet access"},
              {label:"2027 Election Spend (Est.)",value:"$1.2B",sub:"Campaign intelligence & polling combined"},
              {label:"Time to Election",value:"~24 Mo",sub:"New Age arrives with 2 years verified data",vc:"var(--green)"},
            ].map((c,i)=>(
              <Reveal key={c.label} delay={i*.1} direction="right">
                <div className="market-card">
                  <div className="market-card-label">{c.label}</div>
                  <div className="market-card-value" style={{color:c.vc||"var(--gold)"}}>{c.value}</div>
                  <div className="market-card-sub">{c.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div style={{marginTop:48}}>
          <Reveal><div className="section-tag" style={{marginBottom:24}}>Revenue Streams</div></Reveal>
          <div className="revenue-grid">
            {[
              {icon:"🎵",title:"Record Labels",desc:"Early signal intelligence on which artist is about to break. Predictive A&R data from verified youth.",price:"₦500K–₦2M / season"},
              {icon:"📣",title:"Brand Partnerships",desc:"Access to verified Nigerian youth with opinions on record. Highest-quality audience in market.",price:"₦1M–₦5M / campaign"},
              {icon:"🏛️",title:"Government Agencies",desc:"Commissioned forecasting for policy, economic sentiment, and public opinion measurement.",price:"Custom contracts"},
              {icon:"📰",title:"Media Organisations",desc:"License the New Age Youth Index for editorial. Once Channels TV cites it, each citation compounds.",price:"₦2M–₦8M / year"},
            ].map((r,i)=>(
              <Reveal key={r.title} delay={i*.1}>
                <div className="rev-card">
                  <div className="rev-icon">{r.icon}</div>
                  <div className="rev-title">{r.title}</div>
                  <div className="rev-desc">{r.desc}</div>
                  <div className="rev-price">{r.price}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOURNEY ── */}
      <section id="journey" style={{background:"var(--deep)"}}>
        <Reveal><div className="section-tag">User Journey</div></Reveal>
        <Reveal delay={.1}><div className="section-title">FROM WHATSAPP<br/><span style={{color:"var(--cyan)"}}>TO ORACLE.</span></div></Reveal>
        <Reveal delay={.2}><div className="section-sub">No app. No account. Nigerian youth already have everything they need. We meet them where they are.</div></Reveal>
        <div className="journey-steps">
          {[
            {icon:"📲",label:"Receive Question",desc:"A prediction question drops on WhatsApp. Simple, culturally timed. Voice note or text accepted.",num:"01",color:"var(--cyan)"},
            {icon:"💬",label:"Send Prediction",desc:"Participant replies with their prediction. No signup. No friction. Just an opinion with a record.",num:"02",color:"var(--gold)"},
            {icon:"⚡",label:"Earn Instantly",desc:"₦1,000 hits immediately for participating. Correct predictions earn bonus. Accuracy record grows.",num:"03",color:"var(--green)"},
            {icon:"🏆",label:"Build Reputation",desc:"Public accuracy record compounds over time. From Newcomer to Oracle — the record becomes the asset.",num:"04",color:"#c084fc"},
          ].map((s,i)=>(
            <Reveal key={s.label} delay={i*.15}>
              <div className="journey-step" style={{borderTop:`3px solid ${s.color}`}}>
                <div className="journey-step-num">{s.num}</div>
                <PulseIcon icon={s.icon} color={s.color} size={52}/>
                <div className="journey-title">{s.label}</div>
                <div className="journey-desc">{s.desc}</div>
                {i<3&&<div className="journey-arrow">→</div>}
              </div>
            </Reveal>
          ))}
        </div>
        <DataFlowLine/>
        <Reveal delay={.3}>
          <div style={{background:"var(--card)",border:"1px solid var(--border)",padding:40}}>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:3,textTransform:"uppercase",color:"var(--cyan)",marginBottom:24}}>The Moat In Plain Language</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:32}}>
              {[
                {label:"Community",value:"2 years of cultural credibility. 48K subscribers who trusted first.",color:"var(--cyan)"},
                {label:"Accuracy Record",value:"Blockchain-timestamped predictions from Season 1. Cannot be faked or replicated.",color:"var(--gold)"},
                {label:"Index Authority",value:"Once Channels TV cites the New Age Index, each citation makes the next more likely.",color:"var(--green)"},
              ].map(m=>(
                <div key={m.label}>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:24,color:m.color,marginBottom:8,letterSpacing:2}}>{m.label}</div>
                  <div style={{fontSize:13,color:"var(--muted)",lineHeight:1.6}}>{m.value}</div>
                </div>
              ))}
            </div>
            <div style={{marginTop:28,padding:"20px 24px",background:"rgba(0,200,255,.04)",borderLeft:"3px solid var(--cyan)"}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:12,color:"var(--text)",lineHeight:1.7}}>"A competitor starting today would reach the 2027 election cycle with nothing. <span style={{color:"var(--cyan)"}}>New Age arrives with two years of verified accuracy.</span> That gap does not close quickly."</div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── ROADMAP ── */}
      <section id="roadmap">
        <ParticleField count={20}/>
        <Reveal><div className="section-tag">Season Roadmap</div></Reveal>
        <Reveal delay={.1}><div className="section-title">MUSIC TODAY.<br/><span style={{color:"var(--gold)"}}>ELECTIONS 2027.</span></div></Reveal>
        <Reveal delay={.2}><div className="section-sub">Each season expands the verified accuracy record. By 2027 New Age will have spent two years calling outcomes correctly.</div></Reveal>
        <div className="roadmap">
          {SEASONS.map((s,i)=>(
            <Reveal key={i} delay={i*.1}>
              <div className={`season ${activeSeason===i?"active":""}`}
                onClick={()=>setActiveSeason(i)}
                style={{borderTop:activeSeason===i?`3px solid ${s.color}`:"3px solid rgba(255,255,255,0.05)"}}>
                <div className="season-num">{s.num}</div>
                <div className="season-icon" style={{animationDelay:`${i*.5}s`}}>{s.icon}</div>
                <div className="season-name" style={{color:activeSeason===i?s.color:"var(--text)"}}>{s.name}</div>
                <div className="season-desc">{s.desc}</div>
                <DataFlowLine/>
                <span className={`season-status ${s.status==="live"?"status-live":s.status==="next"?"status-next":"status-upcoming"}`}>
                  {s.status==="live"?"● LIVE NOW":s.status==="next"?"NEXT UP":"UPCOMING"}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Timeline */}
        <Reveal delay={.3}>
          <div style={{marginTop:48,padding:"32px 40px",background:"var(--card)",border:"1px solid var(--border)"}}>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:3,color:"var(--muted)",textTransform:"uppercase",marginBottom:28}}>Timeline to 2027 Election</div>
            <div style={{display:"flex",alignItems:"center",position:"relative"}}>
              <div style={{position:"absolute",top:"38%",left:0,right:0,height:2,background:"rgba(255,255,255,0.06)"}}/>
              <div style={{position:"absolute",top:"38%",left:0,width:"20%",height:2,background:"linear-gradient(90deg,var(--cyan),var(--gold))",boxShadow:"0 0 8px var(--cyan)"}}/>
              {["Now · S1","Q3 2025 · S2","Q1 2026 · S3","Q3 2026 · S4","2027 · Elections"].map((label,i)=>{
                const colors2=["var(--cyan)","var(--gold)","var(--green)","#c084fc","#fb923c"];
                const [top,bot]=label.split(" · ");
                return (
                  <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:8,position:"relative",zIndex:1}}>
                    <div style={{fontFamily:"'Space Mono',monospace",fontSize:9,color:"var(--muted)",letterSpacing:1,textAlign:"center"}}>{top}</div>
                    <div style={{width:i===0?14:10,height:i===0?14:10,borderRadius:"50%",background:colors2[i],boxShadow:`0 0 12px ${colors2[i]}`,animation:i===0?"livePulse 1.5s infinite":"none"}}/>
                    <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:13,color:colors2[i],letterSpacing:1,textAlign:"center"}}>{bot}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section" id="invest">
        <ParticleField count={35}/>
        <Reveal><div className="cta-title">THIS IS NOT A STARTUP.<br/><span>THIS IS INFRASTRUCTURE.</span></div></Reveal>
        <Reveal delay={.2}><div className="cta-sub">Two years of community trust, cultural credibility, and blockchain-verified accuracy — already paid for. We are raising to build the rails beneath a community that already exists.</div></Reveal>
        <Reveal delay={.3}>
          <div className="seed-ask">
            <div className="seed-ask-label">Seed Round Ask</div>
            <div className="seed-ask-amount">$750,000</div>
            <div className="seed-ask-desc">To fund Season 1 launch, WhatsApp infrastructure, Solana integration, participant rewards, team, and 12-month runway. <strong style={{color:"var(--text)"}}>The community already exists. We are building the rails beneath it.</strong></div>
          </div>
        </Reveal>
        <Reveal delay={.4}>
          <div className="cta-btns" style={{marginTop:40}}>
            <button className="btn-primary">Request Pitch Deck</button>
            <button className="btn-secondary">Schedule a Call</button>
          </div>
        </Reveal>
        <div style={{marginTop:64,fontFamily:"'Space Mono',monospace",fontSize:10,color:"var(--muted)",letterSpacing:2,textTransform:"uppercase"}}>
          NEW AGE · NATIONAL PREDICTION INTELLIGENCE NETWORK · NIGERIA · 2024
        </div>
      </section>
    </>
  );
}
