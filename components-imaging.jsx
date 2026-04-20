// ====================================================================
// PACS / X-ray viewer with zoom, pan, ruler measurement, WW/WL
// ====================================================================
function ImagingView({ p }) {
  const r = CLINIC_DATA.radiology;
  const [zoom, setZoom] = uS1(1);
  const [pan, setPan] = uS1({ x: 0, y: 0 });
  const [tool, setTool] = uS1('pan');
  const [ww, setWW] = uS1(60);   // brightness
  const [wl, setWL] = uS1(50);   // contrast
  const [invert, setInvert] = uS1(false);
  const [measures, setMeasures] = uS1([{ x1: 55, y1: 45, x2: 62, y2: 52, label: '2.1 cm' }]);
  const [active, setActive] = uS1(0);
  const stageRef = useRef(null);
  const dragState = useRef({ mode: null, sx:0, sy:0, ox:0, oy:0 });

  const onDown = (e) => {
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    if (tool === 'ruler') {
      setMeasures([...measures, { x1: x, y1: y, x2: x + 4, y2: y + 4, label: '— cm' }]);
      dragState.current = { mode:'rulerDrag', idx: measures.length, sx: x, sy: y };
    } else if (tool === 'pan') {
      dragState.current = { mode:'pan', sx:e.clientX, sy:e.clientY, ox: pan.x, oy: pan.y };
    } else if (tool === 'ww') {
      dragState.current = { mode:'ww', sx:e.clientX, sy:e.clientY, owl: wl, oww: ww };
    }
  };
  const onMove = (e) => {
    if (!dragState.current.mode) return;
    if (dragState.current.mode === 'pan') {
      setPan({ x: dragState.current.ox + (e.clientX - dragState.current.sx), y: dragState.current.oy + (e.clientY - dragState.current.sy) });
    } else if (dragState.current.mode === 'rulerDrag') {
      const rect = stageRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      const next = [...measures];
      const idx = dragState.current.idx;
      if (next[idx]) {
        const dx = x - dragState.current.sx, dy = y - dragState.current.sy;
        const cm = Math.sqrt(dx*dx + dy*dy) * 0.28;
        next[idx] = { ...next[idx], x2: x, y2: y, label: cm.toFixed(1) + ' cm' };
        setMeasures(next);
      }
    } else if (dragState.current.mode === 'ww') {
      setWW(Math.max(0, Math.min(100, dragState.current.oww + (e.clientX - dragState.current.sx) * 0.3)));
      setWL(Math.max(0, Math.min(100, dragState.current.owl - (e.clientY - dragState.current.sy) * 0.3)));
    }
  };
  const onUp = () => { dragState.current = { mode: null }; };
  const onWheel = (e) => {
    e.preventDefault();
    setZoom(z => Math.max(0.4, Math.min(4, z - e.deltaY * 0.002)));
  };

  const thumbs = [
    { l: 'CXR PA', date: '04/18', active: true },
    { l: 'CXR PA', date: '25/11' },
    { l: 'CXR PA', date: '24/06' },
    { l: 'Knee AP', date: '23/09' },
    { l: 'Knee Lat', date: '23/09' },
  ];

  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 360px', gap:10, flex:1, minHeight:0}}>
      <div className="panel" style={{overflow:'hidden'}}>
        <div className="panel-header">
          <Icon name="image" size={14}/>
          <span className="title">PACS · {r.study}</span>
          <span className="sub">{r.acc}</span>
          <span style={{flex:1}}/>
          <span className="chip outline">{p.name} · {p.gender}/{p.age}</span>
          <span className="chip accent">{thumbs[active].date}</span>
          <button className="btn xs"><Icon name="download" size={11}/> DICOM</button>
        </div>

        <div
          ref={stageRef}
          className="pacs-stage"
          onMouseDown={onDown}
          onMouseMove={onMove}
          onMouseUp={onUp}
          onMouseLeave={onUp}
          onWheel={onWheel}
          style={{ cursor: tool === 'ruler' ? 'crosshair' : tool === 'pan' ? 'grab' : 'ns-resize' }}
        >
          <div className="pacs-overlay">
            <div>{p.name} · {p.gender}/{p.age}y</div>
            <div>MRN {p.mrn}</div>
            <div>{r.acc}</div>
            <div>2026-04-18 08:55</div>
          </div>
          <div className="pacs-overlay tr">
            <div>CHEST PA UPRIGHT</div>
            <div>kVp 120 · mAs 2.5</div>
            <div>FOV 43 × 43 cm</div>
          </div>
          <div className="pacs-overlay bl">
            <div>W: {Math.round(ww*25)} L: {Math.round(wl*10)}</div>
            <div>ZOOM: {zoom.toFixed(2)}×</div>
            <div>{invert ? 'INVERTED' : 'NORMAL'}</div>
          </div>
          <div className="pacs-overlay br">
            <div>Dept: 家醫科</div>
            <div>Dr. 王大中</div>
            <div>Radiologist: 周光明</div>
          </div>

          <CXRImage
            transform={`translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px)) scale(${zoom})`}
            ww={ww} wl={wl} invert={invert}
          />

          {measures.map((m,i)=>{
            const dx = m.x2 - m.x1, dy = m.y2 - m.y1;
            const len = Math.sqrt(dx*dx + dy*dy);
            const ang = Math.atan2(dy, dx) * 180 / Math.PI;
            return (
              <div key={i}>
                <div className="measure-line" style={{ left: m.x1 + '%', top: m.y1 + '%', width: len + '%', transform: `rotate(${ang}deg)` }}/>
                <div className="measure-label" style={{ left: `calc(${(m.x1+m.x2)/2}% + 8px)`, top: `calc(${(m.y1+m.y2)/2}% - 8px)` }}>{m.label}</div>
              </div>
            );
          })}

          <div className="pacs-tools" onMouseDown={e=>e.stopPropagation()}>
            {[
              { id:'pan', i:'hand', t:'平移' },
              { id:'ruler', i:'ruler', t:'量測' },
              { id:'ww', i:'sun', t:'窗寬窗位' },
            ].map(t => (
              <button key={t.id} className={`tool ${tool===t.id?'active':''}`} onClick={()=>setTool(t.id)} title={t.t}><Icon name={t.i} size={14}/></button>
            ))}
            <div style={{width:1, background:'rgba(255,255,255,0.15)', margin:'0 2px'}}/>
            <button className="tool" onClick={()=>setZoom(z=>Math.min(4, z+0.2))} title="放大"><Icon name="zoomIn" size={14}/></button>
            <button className="tool" onClick={()=>setZoom(z=>Math.max(0.4, z-0.2))} title="縮小"><Icon name="zoomOut" size={14}/></button>
            <button className="tool" onClick={()=>{setZoom(1); setPan({x:0,y:0});}} title="重設"><Icon name="rotate" size={14}/></button>
            <div style={{width:1, background:'rgba(255,255,255,0.15)', margin:'0 2px'}}/>
            <button className={`tool ${invert?'active':''}`} onClick={()=>setInvert(v=>!v)} title="反白">INV</button>
            <button className="tool" onClick={()=>setMeasures([])} title="清除量測"><Icon name="x" size={14}/></button>
          </div>
        </div>

        <div className="thumb-strip">
          {thumbs.map((t,i)=>(
            <div key={i} className={`thumb ${active===i?'active':''}`} onClick={()=>setActive(i)}>
              <div style={{position:'absolute', inset:6, background:'linear-gradient(180deg, #0a1420 0%, #1a2840 40%, #050a14 100%)', borderRadius:2}}>
                <svg viewBox="0 0 60 60" width="100%" height="100%" opacity="0.75">
                  <ellipse cx="30" cy="32" rx="20" ry="24" fill="#243a5e"/>
                  <ellipse cx="22" cy="30" rx="8" ry="14" fill="#0c1827"/>
                  <ellipse cx="38" cy="30" rx="8" ry="14" fill="#0c1827"/>
                </svg>
              </div>
              <div className="lbl">{t.l}</div>
            </div>
          ))}
          <div className="thumb" style={{display:'grid', placeItems:'center', color:'#9ad0ff', background:'var(--panel-3)'}}>
            <Icon name="plus" size={18}/>
          </div>
        </div>
      </div>

      {/* Report panel */}
      <div className="panel">
        <div className="panel-header">
          <Icon name="file" size={14}/>
          <span className="title">放射科報告</span>
          <span className="chip ok">FINAL</span>
        </div>
        <div className="panel-body">
          <div className="kv" style={{marginBottom:10}}>
            <dt>檢查</dt><dd>{r.study}</dd>
            <dt>報告日期</dt><dd>{r.date}</dd>
            <dt>放射科醫師</dt><dd>{r.radiologist}</dd>
            <dt>Accession</dt><dd>{r.acc}</dd>
          </div>

          <div className="section-title">Technique<span className="line"/></div>
          <div style={{fontSize:12.5, color:'var(--ink-2)'}}>{r.technique}</div>

          <div className="section-title">Findings<span className="line"/></div>
          <ul style={{fontSize:12.5, lineHeight:1.55, paddingLeft:18, margin:0}}>
            {r.findings.map((f,i)=>(
              <li key={i} style={{color: f.normal ? 'var(--ink-2)' : 'var(--danger)', fontWeight: f.normal ? 400 : 600, marginBottom:4}}>{f.text}</li>
            ))}
          </ul>

          <div className="section-title">Impression<span className="line"/></div>
          <div className="alert danger" style={{flexDirection:'column', alignItems:'stretch'}}>
            <ol style={{margin:0, paddingLeft:18, fontSize:12.5, lineHeight:1.6}}>
              {r.impression.map((im,i)=><li key={i}>{im}</li>)}
            </ol>
          </div>

          <div className="section-title">過去影像比對<span className="line"/></div>
          {r.priors.map((pr,i)=>(
            <div key={i} style={{display:'flex', alignItems:'center', gap:8, padding:'6px 10px', border:'1px solid var(--border)', borderRadius:6, background:'var(--panel-2)', marginBottom:4, fontSize:12}}>
              <Icon name="image" size={12}/>
              <span className="mono muted" style={{width:80}}>{pr.date}</span>
              <span style={{flex:1}}>{pr.study}</span>
              <span className="chip ok" style={{fontSize:10.5}}>{pr.result}</span>
              <button className="btn xs ghost">比對</button>
            </div>
          ))}

          <div style={{display:'flex', gap:6, marginTop:10}}>
            <button className="btn sm" style={{flex:1}}><Icon name="print" size={11}/> 列印</button>
            <button className="btn sm" style={{flex:1}}><Icon name="send" size={11}/> 傳送</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Fake chest X-ray rendered with SVG layers — stylized but clearly radiographic
function CXRImage({ transform, ww, wl, invert }) {
  const brightness = 0.5 + (ww / 100) * 1.2;
  const contrast = 0.5 + (wl / 100) * 1.5;
  return (
    <div className="film" style={{ transform, width: 520, height: 600, filter: `brightness(${brightness}) contrast(${contrast}) ${invert ? 'invert(1)' : ''}` }}>
      <svg viewBox="0 0 520 600" width="520" height="600">
        <defs>
          <radialGradient id="bg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#1a2d45"/>
            <stop offset="70%" stopColor="#0a1322"/>
            <stop offset="100%" stopColor="#020610"/>
          </radialGradient>
          <radialGradient id="lung" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#0c1b30"/>
            <stop offset="100%" stopColor="#040b17"/>
          </radialGradient>
          <radialGradient id="lesion" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#b9c9dc" stopOpacity="0.9"/>
            <stop offset="40%" stopColor="#637489" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#637489" stopOpacity="0"/>
          </radialGradient>
          <filter id="noise"><feTurbulence baseFrequency="0.9" numOctaves="2"/><feColorMatrix values="0 0 0 0 0.6  0 0 0 0 0.7  0 0 0 0 0.85  0 0 0 0.06 0"/></filter>
        </defs>

        <rect width="520" height="600" fill="url(#bg)"/>
        <rect width="520" height="600" filter="url(#noise)" opacity="0.4"/>

        {/* shoulders / soft tissue outline */}
        <path d="M 70 130 Q 100 100 140 95 Q 180 90 200 110 Q 220 80 260 75 Q 300 80 320 110 Q 340 90 380 95 Q 420 100 450 130 L 460 200 L 470 280 L 465 360 L 450 450 L 430 530 L 400 580 L 120 580 L 90 530 L 70 450 L 55 360 L 50 280 L 60 200 Z" fill="#3d5673" opacity="0.7"/>

        {/* spine */}
        <rect x="250" y="90" width="20" height="420" fill="#5d7a9a" opacity="0.85" rx="4"/>
        {[110, 150, 190, 230, 270, 310, 350, 390, 430, 470].map((y,i)=>(
          <rect key={i} x="246" y={y} width="28" height="4" fill="#1a2840"/>
        ))}

        {/* ribs */}
        {[140, 180, 220, 260, 300, 340, 380, 420].map((y,i)=>(
          <g key={i} opacity="0.55">
            <path d={`M 260 ${y} Q 180 ${y+10} 90 ${y+35}`} stroke="#7691b3" strokeWidth="4" fill="none"/>
            <path d={`M 260 ${y} Q 340 ${y+10} 430 ${y+35}`} stroke="#7691b3" strokeWidth="4" fill="none"/>
          </g>
        ))}

        {/* lung fields */}
        <ellipse cx="155" cy="290" rx="85" ry="150" fill="url(#lung)"/>
        <ellipse cx="365" cy="290" rx="85" ry="150" fill="url(#lung)"/>

        {/* vascular markings */}
        {Array.from({length: 30}).map((_,i)=>{
          const cx = i < 15 ? 145 + Math.random()*50 : 345 + Math.random()*50;
          const cy = 220 + Math.random() * 160;
          const l = 20 + Math.random() * 40;
          const ang = Math.random() * 360;
          return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(ang) * l} y2={cy + Math.sin(ang) * l} stroke="#8aa3c0" strokeWidth="1" opacity="0.45"/>;
        })}

        {/* RML lesion */}
        <ellipse cx="325" cy="330" rx="40" ry="34" fill="url(#lesion)"/>
        <ellipse cx="325" cy="330" rx="22" ry="18" fill="#c5d3e6" opacity="0.55"/>

        {/* heart shadow */}
        <path d="M 210 350 Q 210 300 250 290 L 270 290 Q 310 300 310 350 L 310 450 Q 310 490 260 490 Q 210 490 210 450 Z" fill="#2d445f" opacity="0.85"/>

        {/* diaphragm */}
        <path d="M 65 460 Q 155 500 245 480 Q 265 475 275 480 Q 365 500 455 460 L 455 580 L 65 580 Z" fill="#34516c" opacity="0.9"/>

        {/* clavicles */}
        <path d="M 85 160 Q 180 120 260 140" stroke="#a1b8d4" strokeWidth="5" fill="none"/>
        <path d="M 435 160 Q 340 120 260 140" stroke="#a1b8d4" strokeWidth="5" fill="none"/>

        {/* L/R markers */}
        <text x="30" y="200" fill="#ffcc00" fontSize="28" fontWeight="700" fontFamily="monospace">R</text>
        <text x="480" y="200" fill="#ffcc00" fontSize="28" fontWeight="700" fontFamily="monospace">L</text>
      </svg>
    </div>
  );
}

Object.assign(window, { ImagingView, CXRImage });
