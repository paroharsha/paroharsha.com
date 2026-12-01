// hero.jsx — Home hero (typography-led, no motion)

// ornament layout: kind, size, rotation, drift timing, position; `sm` = also shown on phones
const ORN = [
  { kind:"burst",     size:"clamp(110px, 13vw, 200px)", rot:-8,  dur:16, delay:-3,  pos:{ top:"6%",    left:"5%"  }, sm:true },
  { kind:"moon",      size:"clamp(64px, 8vw, 130px)",   rot:10,  dur:19, delay:-7,  pos:{ top:"12%",   right:"7%" }, sm:true },
  { kind:"starNine",  size:"clamp(54px, 6vw, 96px)",    rot:14,  dur:14, delay:-1,  pos:{ bottom:"13%", left:"13%" }, sm:true },
  { kind:"starEight", size:"clamp(44px, 5vw, 80px)",    rot:-16, dur:17, delay:-9,  pos:{ bottom:"17%", right:"15%" } },
  { kind:"starNine",  size:34, rot:30, dur:12, delay:-5, pos:{ top:"34%", right:"20%" }, opacity:0.8, tiny:true },
  { kind:"starEight", size:26, rot:-22, dur:13, delay:-11, pos:{ top:"64%", left:"6%" }, opacity:0.75, tiny:true },
];

function Hero({ density="regular", onOpenFeatured }){
  const motionRaw = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--motion'));
  const motion = Number.isNaN(motionRaw) ? 1 : motionRaw;
  const pad = density==="compact" ? "60px 36px 40px" : density==="comfy" ? "140px 36px 110px" : "110px 36px 90px";

  return (
    <section style={{ position:"relative", padding:pad, minHeight:"82vh", display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden" }}>
      {/* gold-foil ornaments drifting around the title (respects --motion) */}
      {ORN.map((o, i) => (
        <Ornament key={i} kind={o.kind} size={o.size} className={`orn-float ${o.tiny ? "orn-hide-md" : o.sm ? "" : "orn-hide-sm"}`}
          style={{ position:"absolute", zIndex:1, opacity:o.opacity ?? 0.92,
                   "--rot":`${o.rot}deg`, "--dur":`${o.dur}s`, "--delay":`${o.delay}s`,
                   ...(motion > 0 ? {} : { animation:"none", transform:`rotate(${o.rot}deg)` }),
                   ...o.pos }}/>
      ))}

      {/* central composition — bare paper, typography-led */}
      <div className="glass-soft" style={{ position:"relative", textAlign:"center", zIndex:2, maxWidth:1100, padding:"0 24px" }}>
        <div className="eyebrow" style={{ marginBottom:36 }}>
          <span style={{ borderTop:"1px solid var(--line-strong)", display:"inline-block", width:48, verticalAlign:"middle", marginRight:16 }}></span>
          Paro Harsha's studio
          <span style={{ borderTop:"1px solid var(--line-strong)", display:"inline-block", width:48, verticalAlign:"middle", marginLeft:16 }}></span>
        </div>

        <h1 style={{
          fontFamily:"var(--font-display)",
          fontSize:"clamp(64px, 13vw, 180px)",
          lineHeight:0.9,
          letterSpacing:0,
          fontWeight:700,
          marginBottom:0
        }}>
          Marginalia
        </h1>

        {/* thin rule divider with a star — a nod to the printed mascot */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:16, marginTop:30, marginBottom:6 }}>
          <span style={{ flex:"0 0 60px", height:1, background:"var(--line-strong)" }}/>
          <Ornament kind="starEight" size={26}/>
          <span style={{ flex:"0 0 60px", height:1, background:"var(--line-strong)" }}/>
        </div>

        <p style={{
          fontFamily:"var(--font-display)",
          fontStyle:"var(--font-display-sub)",
          fontWeight:500,
          fontSize:"clamp(24px, 2.8vw, 38px)",
          color:"var(--ink-dim)",
          marginTop:22,
          maxWidth:620,
          marginLeft:"auto", marginRight:"auto",
          lineHeight:1.25
        }}>
          Notes from memory — drawings, paintings, and the thoughts that accompanied them.
        </p>

        <div style={{ display:"flex", gap:14, justifyContent:"center", marginTop:44, flexWrap:"wrap" }}>
          <button className="btn" onClick={onOpenFeatured}>Draw a piece ⟶</button>
          <button className="btn btn-ghost" onClick={()=>document.getElementById('latest')?.scrollIntoView({behavior:'smooth', block:'start'})}>Read latest</button>
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;
