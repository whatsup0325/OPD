// ====================================================================
// Orders (lab/imaging) + Lab reports viewer + Imaging PACS
// ====================================================================
function OrdersView({ p }) {
  const [selected, setSelected] = uS1({
    lab: new Set(['CBC/DC', 'CRP', 'BUN/Cr']),
    rad: new Set(['CXR PA']),
    micro: new Set(['Sputum Gram Stain', 'Sputum Culture']),
  });

  const toggle = (cat, item) => {
    const next = { ...selected };
    const s = new Set(next[cat]);
    s.has(item) ? s.delete(item) : s.add(item);
    next[cat] = s;
    setSelected(next);
  };

  const labItems = [
    { g:'血液檢查', items: ['CBC/DC', 'ESR', 'CRP', 'PT/PTT', 'D-dimer'] },
    { g:'生化', items: ['BUN/Cr', 'eGFR', 'AST/ALT', 'GGT', 'Lipid profile', 'HbA1c', 'Glucose AC', 'TSH/Free T4', 'Electrolytes (Na/K/Cl)'] },
    { g:'尿液', items: ['Urinalysis', 'Urine Culture', 'Microalbumin'] },
  ];
  const radItems = [
    { g:'X-ray', items: ['CXR PA', 'CXR Lat', 'KUB', 'L-spine AP/Lat', '膝關節 AP/Lat'] },
    { g:'CT', items: ['Chest CT w/o contrast', 'Chest CT w/ contrast', 'Brain CT'] },
    { g:'MRI / US', items: ['Brain MRI', 'Abdomen US', 'Thyroid US'] },
  ];
  const microItems = [
    { g:'細菌學', items: ['Sputum Gram Stain', 'Sputum Culture', 'Blood Culture × 2', 'Urine Culture'] },
    { g:'結核', items: ['AFB Smear × 3', 'TB PCR', 'IGRA (QuantiFERON)'] },
  ];

  const totalCount = selected.lab.size + selected.rad.size + selected.micro.size;

  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 320px', gap:10, flex:1, minHeight:0}}>
      <div className="panel">
        <PatientHeader p={p}/>
        <div className="panel-body" style={{padding:14}}>
          <div className="section-title">開立檢驗 / 檢查<span className="line"/>
            <span className="chip outline">本次 {totalCount} 項</span>
          </div>

          <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:10}}>
            <OrderGroup title="🧪 檢驗" groups={labItems} selected={selected.lab} onToggle={(x)=>toggle('lab', x)} color="var(--teal)"/>
            <OrderGroup title="📷 影像檢查" groups={radItems} selected={selected.rad} onToggle={(x)=>toggle('rad', x)} color="var(--accent)"/>
            <OrderGroup title="🧫 微生物" groups={microItems} selected={selected.micro} onToggle={(x)=>toggle('micro', x)} color="var(--purple)"/>
          </div>

          <div className="section-title">已選取<span className="line"/></div>
          <table className="dtable">
            <thead><tr><th>類別</th><th>項目</th><th>優先度</th><th>指示</th><th>預約日</th><th/></tr></thead>
            <tbody>
              {[...selected.lab].map(x => <OrderRow key={x} cat="檢驗" name={x} onRm={()=>toggle('lab', x)}/>)}
              {[...selected.rad].map(x => <OrderRow key={x} cat="影像" name={x} stat onRm={()=>toggle('rad', x)}/>)}
              {[...selected.micro].map(x => <OrderRow key={x} cat="微生物" name={x} onRm={()=>toggle('micro', x)}/>)}
            </tbody>
          </table>

          <div style={{display:'flex', gap:8, marginTop:12}}>
            <button className="btn sm"><Icon name="file" size={11}/> 套用 URI 組套</button>
            <button className="btn sm"><Icon name="sparkle" size={11}/> AI 建議檢查</button>
            <span style={{flex:1}}/>
            <span className="chip outline">預計費用 NT$ 1,284</span>
            <button className="btn primary"><Icon name="send" size={12}/> 送檢驗科 / 放射科</button>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <Icon name="clock" size={14}/>
          <span className="title">檢查流程 · 預約資訊</span>
        </div>
        <div className="panel-body">
          <div className="section-title">今日流程<span className="line"/></div>
          <WorkflowSteps steps={[
            { n:'1', l:'批價 / 繳費', t:'B1 批價窗口', d:'~3 min', s:'next' },
            { n:'2', l:'抽血 / 採檢', t:'1F 檢驗櫃台', d:'~10 min', s:'next' },
            { n:'3', l:'胸部 X 光', t:'B1 放射部 04 室', d:'~5 min', s:'next' },
            { n:'4', l:'報告回覆', t:'LINE / 門診回診', d:'~2 日', s:'wait' },
          ]}/>

          <div className="section-title">注意事項<span className="line"/></div>
          <div style={{display:'flex', flexDirection:'column', gap:6, fontSize:12}}>
            <div className="alert info"><div className="aicon">i</div><div>痰液採檢建議於清晨深咳取得, 共 3 次連續</div></div>
            <div className="alert warn"><div className="aicon">!</div><div>已孕或疑似懷孕請務必告知放射師</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderGroup({ title, groups, selected, onToggle, color }) {
  return (
    <div style={{border:'1px solid var(--border)', borderRadius:8, background:'var(--panel)', overflow:'hidden'}}>
      <div style={{padding:'8px 10px', background:'var(--panel-2)', borderBottom:'1px solid var(--border)', fontWeight:600, fontSize:12.5, borderLeft:`3px solid ${color}`}}>
        {title}
      </div>
      <div style={{padding:8, display:'flex', flexDirection:'column', gap:10}}>
        {groups.map(g => (
          <div key={g.g}>
            <div style={{fontSize:10.5, fontWeight:600, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.04em', padding:'2px 4px 4px'}}>{g.g}</div>
            <div style={{display:'flex', flexWrap:'wrap', gap:4}}>
              {g.items.map(it => {
                const on = selected.has(it);
                return (
                  <button key={it} onClick={()=>onToggle(it)}
                    className="btn xs"
                    style={{background: on ? color : 'var(--panel)', color: on ? '#fff' : 'var(--ink-2)', borderColor: on ? color : 'var(--border)'}}>
                    {on && <Icon name="check" size={10}/>}{it}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrderRow({ cat, name, stat, onRm }) {
  return (
    <tr>
      <td><span className={`chip ${cat === '影像' ? 'accent' : cat === '微生物' ? 'purple' : 'teal'}`}>{cat}</span></td>
      <td style={{fontWeight:600}}>{name}</td>
      <td>
        <select className="select" defaultValue={stat ? 'STAT' : 'Routine'} style={{padding:'2px 6px', fontSize:11.5, width:'auto'}}>
          <option>Routine</option><option>STAT</option><option>ASAP</option>
        </select>
      </td>
      <td><input className="input" placeholder="臨床指示..." style={{padding:'2px 6px', fontSize:11.5}}/></td>
      <td className="mono" style={{fontSize:11}}>TODAY</td>
      <td><button className="btn xs ghost danger" onClick={onRm}><Icon name="x" size={10}/></button></td>
    </tr>
  );
}

function WorkflowSteps({ steps }) {
  return (
    <div style={{display:'flex', flexDirection:'column', gap:4}}>
      {steps.map((s,i)=>(
        <div key={i} style={{display:'grid', gridTemplateColumns:'24px 1fr auto', gap:8, padding:'8px 10px', border:'1px solid var(--border)', borderRadius:6, background: s.s === 'next' ? 'var(--panel-2)' : 'transparent', alignItems:'center'}}>
          <div style={{width:22, height:22, borderRadius:'50%', background: s.s === 'next' ? 'var(--accent)' : 'var(--panel-3)', color: s.s === 'next' ? '#fff' : 'var(--ink-3)', display:'grid', placeItems:'center', fontFamily:'var(--mono)', fontSize:11, fontWeight:600}}>{s.n}</div>
          <div>
            <div style={{fontWeight:600, fontSize:12.5}}>{s.l}</div>
            <div className="muted mono" style={{fontSize:10.5}}>{s.t}</div>
          </div>
          <div className="chip outline" style={{fontSize:10.5}}>{s.d}</div>
        </div>
      ))}
    </div>
  );
}

// ====================================================================
// Lab reports viewer — red abnormal highlight
// ====================================================================
function LabsView({ p }) {
  const [sel, setSel] = uS1('CBC');
  const labs = CLINIC_DATA.labs;
  return (
    <div style={{display:'grid', gridTemplateColumns:'240px 1fr 280px', gap:10, flex:1, minHeight:0}}>
      <div className="panel">
        <div className="panel-header"><Icon name="flask" size={14}/><span className="title">報告列表</span></div>
        <div className="panel-body" style={{padding:8}}>
          {[
            { d:'2026/04/18 10:12', n:'CBC + Biochem', s:'new', flag:'H!' },
            { d:'2026/04/18 09:45', n:'Sputum Gram', s:'new' },
            { d:'2026/04/18 08:55', n:'CXR PA', s:'new', flag:'!' },
            { d:'2025/11/20', n:'CBC + Biochem', s:'' },
            { d:'2025/08/04', n:'健檢: 脂質 + 肝腎', s:'', flag:'H' },
            { d:'2025/05/18', n:'Allergen panel', s:'' },
            { d:'2024/06/03', n:'CXR PA', s:'' },
          ].map((r,i)=>(
            <div key={i} style={{display:'grid', gridTemplateColumns:'1fr auto', gap:4, padding:'8px 10px', borderRadius:6, cursor:'pointer', background: i===0 ? 'var(--accent-soft)' : 'transparent', marginBottom:2}}>
              <div>
                <div style={{fontSize:12, fontWeight:500}}>{r.n}</div>
                <div className="mono muted" style={{fontSize:10.5}}>{r.d}</div>
              </div>
              <div style={{display:'flex', flexDirection:'column', gap:2, alignItems:'flex-end'}}>
                {r.s === 'new' && <span className="chip accent" style={{fontSize:10}}>NEW</span>}
                {r.flag === 'H!' && <span className="chip danger" style={{fontSize:10}}>異常</span>}
                {r.flag === '!' && <span className="chip warn" style={{fontSize:10}}>關注</span>}
                {r.flag === 'H' && <span className="chip warn" style={{fontSize:10}}>高</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <Icon name="chart" size={14}/>
          <span className="title">檢驗報告 · CBC + Biochem</span>
          <span className="sub">採檢 2026/04/18 09:12 · 發報 10:12</span>
          <span style={{flex:1}}/>
          <span className="chip danger"><Icon name="alert" size={10}/> 3 項異常</span>
          <button className="btn xs"><Icon name="download" size={11}/></button>
        </div>
        <div className="panel-body" style={{padding:0}}>
          <div style={{padding:'10px 14px', background:'var(--panel-2)', borderBottom:'1px solid var(--border)', display:'flex', gap:10, alignItems:'center'}}>
            <span className="chip outline mono">LAB# L20260418-001823</span>
            <span className="chip outline">檢驗師: 張技術師</span>
            <span className="chip outline">開單醫師: 王大中</span>
            <span style={{flex:1}}/>
            <div className="seg">
              <button className="active">表格</button><button>趨勢圖</button><button>原始</button>
            </div>
          </div>

          {labs.map(cat => (
            <div key={cat.cat}>
              <div style={{padding:'6px 14px', background:'var(--panel-3)', fontSize:11, fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase', color:'var(--ink-3)'}}>
                {cat.cat}
              </div>
              <table className="dtable">
                <thead><tr><th style={{width:'25%'}}>檢驗項目</th><th style={{width:120}}>結果</th><th>單位</th><th>參考值</th><th>旗標</th><th>趨勢</th><th>上次</th></tr></thead>
                <tbody>
                  {cat.items.map(r=>{
                    const abn = r.flag.includes('!');
                    const high = r.flag === 'H' && !abn;
                    const low = r.flag === 'L';
                    return (
                      <tr key={r.k}>
                        <td style={{fontWeight:500}}>{r.k}</td>
                        <td className={`num ${abn?'num-abn':high?'num-high':low?'hl-low':''}`} style={{fontWeight: r.flag?600:500, fontSize:13}}>{r.v}</td>
                        <td className="muted mono">{r.u}</td>
                        <td className="muted mono">{r.ref}</td>
                        <td>
                          {r.flag === 'H!' && <span className="chip danger">H ↑</span>}
                          {r.flag === 'H' && <span className="chip warn">H ↑</span>}
                          {r.flag === 'L' && <span className="chip accent">L ↓</span>}
                        </td>
                        <td><Sparkline flag={r.flag}/></td>
                        <td className="muted mono" style={{fontSize:11}}>{typeof r.v === 'number' ? (r.v * (0.85 + Math.random()*0.1)).toFixed(1) : '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <div className="panel-header"><Icon name="info" size={14}/><span className="title">解讀與建議</span></div>
        <div className="panel-body">
          <div className="alert danger">
            <div className="aicon">!</div>
            <div>
              <b>CRP 42.5 mg/L</b> — 顯著升高, 支持細菌感染<br/>
              <b>WBC 11.3 + Neut% 78%</b> — neutrophilic leukocytosis<br/>
              合併 CXR RML consolidation → 符合 CAP 診斷
            </div>
          </div>
          <div className="section-title">建議處置<span className="line"/></div>
          <ul style={{fontSize:12, lineHeight:1.6, paddingLeft:16, color:'var(--ink-2)'}}>
            <li>經驗性抗生素 (Macrolide 首選)</li>
            <li>等待痰液培養敏感性試驗 (D+2)</li>
            <li>3 天後回診評估療效</li>
            <li>若惡化 → 請至急診</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Sparkline({ flag }) {
  const base = 20;
  const pts = Array.from({length: 8}).map((_, i) => {
    const y = base - (Math.sin(i * 0.8) * 3 + Math.random() * 3);
    return `${i * 10},${y}`;
  });
  // last point "current"
  const lastY = flag?.includes('H') ? 6 : flag === 'L' ? 30 : 18;
  pts.push(`${8*10},${lastY}`);
  return (
    <svg className="spark" viewBox="0 0 85 36" width="70" height="20">
      <polyline points={pts.join(' ')} fill="none" stroke={flag?.includes('!') ? 'var(--danger)' : flag === 'H' ? 'var(--warn)' : flag === 'L' ? 'var(--accent)' : 'var(--ink-4)'} strokeWidth="1.5"/>
      <circle cx="80" cy={lastY} r="2.5" fill={flag?.includes('!') ? 'var(--danger)' : flag === 'H' ? 'var(--warn)' : flag === 'L' ? 'var(--accent)' : 'var(--ink-4)'}/>
    </svg>
  );
}

Object.assign(window, { OrdersView, LabsView, OrderGroup, OrderRow, WorkflowSteps, Sparkline });
