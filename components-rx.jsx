// ====================================================================
// Prescription (Rx) view — drug search, interaction, sets, sig builder
// ====================================================================
function RxView({ p }) {
  const [search, setSearch] = uS1('');
  const [rx, setRx] = uS1([
    { id: 1, name: 'Azithromycin', tw: '阿奇黴素', form: 'Tab 250mg', qty: 2, freq: 'QD', route: 'PO', days: 3, total: 6, meal: 'AC', note: '首劑 500mg, 之後 250mg QD', warn: null, primary: true },
    { id: 2, name: 'Acetaminophen', tw: '普拿疼', form: 'Tab 500mg', qty: 1, freq: 'Q6H PRN', route: 'PO', days: 5, total: 20, meal: 'PC', note: '發燒 > 38°C 或頭痛時', warn: null },
    { id: 3, name: 'Ambroxol', tw: '化痰錠', form: 'Tab 30mg', qty: 1, freq: 'TID', route: 'PO', days: 5, total: 15, meal: 'PC', note: '', warn: null },
  ]);
  const [selected, setSelected] = uS1(0);

  const filtered = search.trim()
    ? CLINIC_DATA.drugDB.filter(d => (d.name + d.tw).toLowerCase().includes(search.toLowerCase()))
    : [];

  const addDrug = (d) => {
    const warn = d.allergyWarn ? { level: 'severe', msg: `過敏衝突: 病人對 Penicillin 過敏, ${d.name} 屬 β-lactam 類` } : null;
    setRx([...rx, { id: Date.now(), name: d.name, tw: d.tw, form: d.form, qty:1, freq:'TID', route:d.route, days:5, total:15, meal:'PC', note:'', warn }]);
    setSearch('');
  };
  const removeDrug = (id) => setRx(rx.filter(r => r.id !== id));

  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 300px', gap:10, flex:1, minHeight:0}}>
      <div className="panel">
        <PatientHeader p={p}/>
        <div className="panel-body" style={{padding: 14}}>
          <div className="alert danger" style={{marginBottom:10}}>
            <div className="aicon">!</div>
            <div style={{flex:1}}>
              <div><b>過敏提醒</b> — 本病人對 <b>Penicillin</b> 過敏 (蕁麻疹, 臉部腫脹, severe, 2019/04 陳醫師記錄)</div>
              <div className="muted" style={{fontSize:11, marginTop:2}}>系統將自動過濾 β-lactam 類抗生素並強制再次確認</div>
            </div>
          </div>

          <div className="section-title">藥品檢索<span className="line"/>
            <span className="chip outline">健保代碼 · 學名 · 商品名</span>
          </div>
          <div style={{position: 'relative'}}>
            <div className="global-search" style={{width:'100%', padding:'7px 12px'}}>
              <Icon name="search" size={14}/>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="輸入學名 / 商品名 / 健保代碼 (例: Amoxi, 普拿疼, A044)"/>
              <span className="kbd">↑↓</span>
            </div>
            {filtered.length > 0 && (
              <div className="search-dropdown">
                {filtered.map((d,i)=>(
                  <div key={d.name} className={`drug-item ${i===0?'sel':''}`} onClick={() => addDrug(d)}>
                    <div>
                      <div className="drug-name">{d.name} <span className="muted">· {d.tw}</span></div>
                      <div className="drug-meta">{d.form} · {d.route} · {d.class}</div>
                    </div>
                    <div style={{textAlign:'right'}}>
                      <div className="mono" style={{fontSize:11, color:'var(--ink-3)'}}>{d.nhi}</div>
                      {d.allergyWarn && <span className="chip danger">過敏!</span>}
                      {d.interaction && <span className="chip warn">交互</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="section-title">本次處方 ({rx.length})<span className="line"/>
            <span className="chip outline mono">總日數 5d · 健保給付 NT$ 324</span>
          </div>

          <table className="dtable">
            <thead>
              <tr>
                <th style={{width:26}}/>
                <th>藥品名稱 / 劑型</th>
                <th style={{width:72}}>劑量</th>
                <th style={{width:100}}>頻次</th>
                <th style={{width:60}}>途徑</th>
                <th style={{width:56}}>日數</th>
                <th style={{width:60}}>總量</th>
                <th style={{width:56}}>用餐</th>
                <th style={{width:24}}/>
              </tr>
            </thead>
            <tbody>
              {rx.map((r,i)=>(
                <React.Fragment key={r.id}>
                  <tr onClick={()=>setSelected(i)} style={{background: selected===i ? 'var(--accent-soft)' : undefined, cursor:'pointer'}}>
                    <td><Icon name="drag" size={12} className="muted"/></td>
                    <td>
                      <div style={{fontWeight:600}}>{r.name} <span className="muted" style={{fontWeight:400}}>· {r.tw}</span></div>
                      <div className="muted mono" style={{fontSize:10.5}}>{r.form}</div>
                    </td>
                    <td><div className="num-group"><button>−</button><input defaultValue={r.qty}/><button>+</button></div></td>
                    <td><select className="select" defaultValue={r.freq} style={{padding:'3px 6px', fontSize:12}}>
                      <option>QD</option><option>BID</option><option>TID</option><option>QID</option><option>Q4H</option><option>Q6H</option><option>Q8H</option><option>Q6H PRN</option><option>HS</option><option>STAT</option>
                    </select></td>
                    <td><select className="select" defaultValue={r.route} style={{padding:'3px 6px', fontSize:12}}>
                      <option>PO</option><option>IV</option><option>IM</option><option>SC</option><option>INH</option><option>TOP</option>
                    </select></td>
                    <td><div className="num-group"><button>−</button><input defaultValue={r.days}/><button>+</button></div></td>
                    <td className="mono num">{r.total}</td>
                    <td><select className="select" defaultValue={r.meal} style={{padding:'3px 6px', fontSize:12}}>
                      <option>AC</option><option>PC</option><option>HS</option><option>PRN</option>
                    </select></td>
                    <td><button className="btn xs ghost danger" onClick={()=>removeDrug(r.id)}><Icon name="x" size={11}/></button></td>
                  </tr>
                  {r.warn && (
                    <tr>
                      <td colSpan={9} style={{padding:0}}>
                        <div className="alert danger" style={{margin:'4px 8px 8px', borderRadius:6}}>
                          <div className="aicon">!</div>
                          <div style={{flex:1}}><b>嚴重衝突</b> — {r.warn.msg}</div>
                          <button className="btn xs">忽略</button>
                          <button className="btn xs danger">替換藥物</button>
                        </div>
                      </td>
                    </tr>
                  )}
                  {r.note && (
                    <tr>
                      <td colSpan={9} style={{padding:'2px 8px 6px 46px', background: selected===i ? 'var(--accent-soft)' : undefined, borderBottom:'1px solid var(--border)'}}>
                        <span className="muted" style={{fontSize:11.5}}><Icon name="info" size={10}/> 醫囑備註: {r.note}</span>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>

          <div style={{display:'flex', gap:8, marginTop:14, alignItems:'center'}}>
            <button className="btn sm"><Icon name="plus" size={11}/> 自行新增</button>
            <button className="btn sm"><Icon name="file" size={11}/> 複製上次處方</button>
            <button className="btn sm"><Icon name="sparkle" size={11}/> 套用 AI 建議</button>
            <span style={{flex:1}}/>
            <span className="chip outline">長期藥 × 0</span>
            <span className="chip outline">慢箋 × 0</span>
            <button className="btn primary"><Icon name="check" size={12}/> 送藥局</button>
          </div>

          <div className="section-title">交互作用 / 腎肝劑量檢核<span className="line"/></div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
            <div className="alert info"><div className="aicon">i</div><div>Azithromycin × 既有 Propranolol: 輕度 QT 延長風險 — 監測心率即可</div></div>
            <div className="alert" style={{background:'var(--ok-soft)', borderColor:'color-mix(in srgb, var(--ok) 30%, transparent)'}}><div className="aicon" style={{background:'var(--ok)', color:'#fff'}}>✓</div><div>eGFR 88 mL/min — 無需調整劑量</div></div>
          </div>
        </div>
      </div>

      {/* Sets panel */}
      <div className="panel">
        <div className="panel-header">
          <Icon name="bolt" size={14}/>
          <span className="title">常用組套</span>
          <span className="sub">{CLINIC_DATA.sets.length}</span>
        </div>
        <div className="panel-body">
          <div className="seg" style={{marginBottom:10}}>
            <button className="active">個人</button>
            <button>科內共用</button>
            <button>醫院標準</button>
          </div>
          <div style={{display:'flex', flexDirection:'column', gap:6}}>
            {CLINIC_DATA.sets.map((s,i)=>(
              <div key={i} className="set-card">
                <div className="sname">{s.name}</div>
                <div className="sdesc">{s.desc}</div>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:6}}>
                  <span className="chip outline" style={{fontSize:10.5}}>{s.items.length} 項</span>
                  <button className="btn xs primary"><Icon name="plus" size={10}/> 一鍵帶入</button>
                </div>
              </div>
            ))}
          </div>

          <div className="section-title">衛教單張<span className="line"/></div>
          <div style={{display:'flex', flexDirection:'column', gap:4}}>
            {['肺炎居家照護', '抗生素使用注意', '發燒處置', '偏頭痛預防'].map(s=>(
              <div key={s} style={{display:'flex', alignItems:'center', gap:6, padding:'6px 8px', border:'1px solid var(--border)', borderRadius:6, background:'var(--panel-2)'}}>
                <Icon name="file" size={12}/>
                <span style={{flex:1, fontSize:12}}>{s}</span>
                <button className="btn xs ghost"><Icon name="print" size={11}/></button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { RxView });
