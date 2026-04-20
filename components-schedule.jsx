// ====================================================================
// Schedule / Appointments calendar + Roster landing view
// ====================================================================
function RosterView({ queue, onSelect, activeMrn }) {
  const stats = {
    total: queue.length,
    done: queue.filter(q => q.status === 'done').length,
    now: queue.filter(q => q.status === 'now').length,
    wait: queue.filter(q => q.status === 'waiting').length,
    avgWait: 12,
  };
  return (
    <div className="panel" style={{flex:1, overflow:'hidden'}}>
      <div className="panel-header">
        <Icon name="list" size={14}/>
        <span className="title">今日門診 · 候診總覽</span>
        <span className="sub">2026/04/18 (五) · 上午診</span>
        <span style={{flex:1}}/>
        <div className="seg">
          <button className="active">全部</button><button>候診</button><button>已看</button><button>未到</button>
        </div>
        <button className="btn sm"><Icon name="filter" size={11}/> 過濾</button>
        <button className="btn sm primary"><Icon name="plus" size={11}/> 加號看診</button>
      </div>

      <div style={{padding:'14px 18px', background:'var(--panel-2)', borderBottom:'1px solid var(--border)', display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap:14}}>
        <RosterKpi l="總掛號" v={stats.total} u="人"/>
        <RosterKpi l="已看診" v={stats.done} u="人" color="var(--ok)"/>
        <RosterKpi l="看診中" v={stats.now} u="人" color="var(--accent)"/>
        <RosterKpi l="候診中" v={stats.wait} u="人" color="var(--warn)"/>
        <RosterKpi l="平均候診" v={stats.avgWait} u="分鐘"/>
        <RosterKpi l="滿意度" v="4.8" u="/ 5.0" color="var(--teal)"/>
      </div>

      <div style={{overflow:'auto', flex:1}}>
        <table className="dtable" style={{fontSize:12.5}}>
          <thead>
            <tr>
              <th style={{width:44}}>號</th>
              <th style={{width:140}}>狀態 / 流程</th>
              <th>姓名</th>
              <th style={{width:100}}>病歷 MRN</th>
              <th style={{width:70}}>性別 / 歲</th>
              <th>主訴 CC</th>
              <th style={{width:150}}>慢性 / 過敏</th>
              <th style={{width:90}}>掛號 / 到診</th>
              <th style={{width:100}}>候診時長</th>
              <th style={{width:100}}/>
            </tr>
          </thead>
          <tbody>
            {queue.map(q => {
              const statusMap = {
                done: { c:'ok', t:'已看診' },
                now: { c:'accent', t:'看診中' },
                waiting: { c:'warn', t:'候診中' },
              };
              const st = statusMap[q.status];
              const waitMin = q.status === 'done' ? Math.floor(Math.random()*8+5) : q.status === 'now' ? 22 : Math.floor(Math.random()*15 + 2);
              return (
                <tr key={q.no} onClick={()=>onSelect(q)} style={{cursor:'pointer', background: q.mrn === activeMrn ? 'var(--accent-soft)' : undefined}}>
                  <td className="mono" style={{fontWeight:600, fontSize:13}}>{q.no}</td>
                  <td>
                    <span className={`chip ${st.c}`}>{st.t}</span>
                    {q.status === 'waiting' && <div style={{display:'flex', gap:2, marginTop:4}}>
                      <div style={{width:16, height:4, background:'var(--ok)', borderRadius:2}}/>
                      <div style={{width:16, height:4, background:'var(--panel-3)', borderRadius:2}}/>
                      <div style={{width:16, height:4, background:'var(--panel-3)', borderRadius:2}}/>
                      <div style={{width:16, height:4, background:'var(--panel-3)', borderRadius:2}}/>
                    </div>}
                    {q.status === 'now' && <div style={{display:'flex', gap:2, marginTop:4}}>
                      <div style={{width:16, height:4, background:'var(--ok)', borderRadius:2}}/>
                      <div style={{width:16, height:4, background:'var(--ok)', borderRadius:2}}/>
                      <div style={{width:16, height:4, background:'var(--accent)', borderRadius:2}}/>
                      <div style={{width:16, height:4, background:'var(--panel-3)', borderRadius:2}}/>
                    </div>}
                  </td>
                  <td style={{fontWeight:600}}>{q.name}</td>
                  <td className="mono">{q.mrn}</td>
                  <td className="mono">{q.gender} / {q.age}</td>
                  <td className="muted" style={{maxWidth:280, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{q.cc}</td>
                  <td>
                    <div style={{display:'flex', flexWrap:'wrap', gap:3}}>
                      {q.flags?.filter(f => f !== '!').map(f =>
                        <span key={f} className={`chip ${f.includes('過敏') ? 'danger' : 'outline'}`} style={{fontSize:10.5}}>{f}</span>
                      )}
                      {(!q.flags || q.flags.filter(f=>f!=='!').length === 0) && <span className="muted" style={{fontSize:11}}>—</span>}
                    </div>
                  </td>
                  <td className="mono" style={{fontSize:11.5}}>{q.time}<div className="muted" style={{fontSize:10.5}}>到: {q.arrived}</div></td>
                  <td className="mono" style={{fontSize:11.5}}>
                    <span style={{color: waitMin > 15 ? 'var(--danger)' : waitMin > 10 ? 'var(--warn)' : 'var(--ink-2)'}}>{waitMin} min</span>
                  </td>
                  <td>
                    <div style={{display:'flex', gap:4, justifyContent:'flex-end'}}>
                      <button className="btn xs" onClick={(e)=>{e.stopPropagation(); onSelect(q);}}>開啟 →</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
function RosterKpi({ l, v, u, color }) {
  return (
    <div>
      <div style={{fontSize:10.5, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.05em', fontWeight:600}}>{l}</div>
      <div style={{display:'flex', alignItems:'baseline', gap:6, marginTop:2}}>
        <span style={{fontFamily:'var(--mono)', fontWeight:700, fontSize:22, letterSpacing:'-0.01em', color: color || 'var(--ink)'}}>{v}</span>
        <span className="muted mono" style={{fontSize:11}}>{u}</span>
      </div>
    </div>
  );
}

// ====================================================================
// Schedule / weekly calendar
// ====================================================================
function ScheduleView() {
  const days = CLINIC_DATA.weekDays;
  const appts = CLINIC_DATA.appts;
  const hours = Array.from({length: 20}, (_, i) => {
    const m = 8 * 60 + i * 30;
    return `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
  });
  const slotHeight = 28;
  const timeToRow = (t) => {
    const [h, m] = t.split(':').map(Number);
    return ((h * 60 + m) - 8 * 60) / 30;
  };

  // Current now line ~ 09:26
  const nowRow = (((9 * 60 + 26) - 8 * 60) / 30);

  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 300px', gap:10, flex:1, minHeight:0}}>
      <div className="panel" style={{overflow:'hidden'}}>
        <div className="panel-header">
          <Icon name="calendar" size={14}/>
          <span className="title">預約行事曆</span>
          <span className="sub">本週 · 2026/04/14 – 04/18</span>
          <span style={{flex:1}}/>
          <div className="seg">
            <button>日</button><button className="active">週</button><button>月</button>
          </div>
          <button className="btn sm"><Icon name="chevL" size={12}/></button>
          <button className="btn sm">今日</button>
          <button className="btn sm"><Icon name="chevR" size={12}/></button>
          <button className="btn sm primary"><Icon name="plus" size={12}/> 新增預約</button>
        </div>
        <div className="cal-grid" style={{flex:1, minHeight:0}}>
          <div className="cal-head" style={{gridColumn: '1 / span 1'}}>
            <div className="dow">&nbsp;</div>
            <div style={{height:12}}/>
          </div>
          {days.map((d,i) => (
            <div key={i} className={`cal-head ${d.today ? 'today' : ''}`}>
              <div className="dow">{d.dow}</div>
              <div className="dnum">{String(d.n).padStart(2,'0')}</div>
              <div style={{fontSize:10.5, color:'var(--ink-3)', fontFamily:'var(--mono)'}}>
                {appts.filter(a => a.day === i).length} 約
              </div>
            </div>
          ))}

          {hours.map((h, ri) => (
            <React.Fragment key={ri}>
              <div className="cal-time" style={{borderBottom: ri % 2 === 1 ? '1px solid var(--border)' : '1px dashed var(--border)'}}>
                {ri % 2 === 0 ? h : ''}
              </div>
              {days.map((_, di) => (
                <div key={di} className={`cal-cell ${ri % 2 === 1 ? 'half' : ''}`} style={{position:'relative'}}>
                  {di === 4 && ri === Math.floor(nowRow) && (
                    <div className="cal-nowline" style={{top: `${(nowRow - Math.floor(nowRow)) * slotHeight}px`, left:'-54px', width:'calc(100vw + 54px)'}}/>
                  )}
                </div>
              ))}
            </React.Fragment>
          ))}

          {/* Overlay events */}
          <div style={{position:'absolute', top:48, left:54, right:0, bottom:0, pointerEvents:'none'}}>
            {appts.map((e,i) => {
              const row = timeToRow(e.start);
              const spanRows = e.dur / 30;
              const dayCol = e.day;
              const dayColWidth = `calc((100% - 0px) / 5)`;
              return (
                <div key={i} className={`cal-event ${e.color || ''}`}
                  style={{
                    position:'absolute',
                    top: row * slotHeight,
                    height: spanRows * slotHeight - 2,
                    left: `calc(${dayCol} * ${dayColWidth} + 2px)`,
                    width: `calc(${dayColWidth} - 4px)`,
                    pointerEvents:'auto'
                  }}
                >
                  <div className="ev-name">{e.name}</div>
                  <div className="ev-meta">{e.start} · {e.type}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header"><Icon name="plus" size={14}/><span className="title">新增預約</span></div>
        <div className="panel-body">
          <div className="field-label">病人</div>
          <div className="global-search" style={{width:'auto', padding:'5px 10px', marginBottom:10}}>
            <Icon name="search" size={13}/><input placeholder="搜尋 MRN / 姓名 / 身分證..."/>
          </div>

          <div className="field-label">預約類別</div>
          <div style={{display:'flex', flexWrap:'wrap', gap:4, marginBottom:10}}>
            {['初診', '追蹤', '報告解說', '慢箋', '疫苗', '產檢', '兒科'].map(x=>(
              <button key={x} className="btn xs" style={{background: x==='追蹤' ? 'var(--accent)' : undefined, color: x==='追蹤' ? '#fff' : undefined, borderColor: x==='追蹤' ? 'var(--accent)' : undefined}}>{x}</button>
            ))}
          </div>

          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:10}}>
            <div>
              <div className="field-label">日期</div>
              <input className="input" defaultValue="2026/04/21"/>
            </div>
            <div>
              <div className="field-label">時段</div>
              <select className="select"><option>上午診 (08–12)</option><option>下午診 (14–17)</option><option>晚診 (18–21)</option></select>
            </div>
          </div>

          <div className="field-label">可預約時段 (4/21 上午)</div>
          <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:4, marginBottom:10}}>
            {['08:30','09:00','09:30','10:00','10:30','11:00','11:30','12:00'].map((t,i) => (
              <button key={t} className="btn xs"
                style={{
                  background: [1,3].includes(i) ? 'var(--panel-3)' : i === 4 ? 'var(--accent)' : undefined,
                  color: i === 4 ? '#fff' : [1,3].includes(i) ? 'var(--ink-4)' : undefined,
                  borderColor: i === 4 ? 'var(--accent)' : undefined,
                  textDecoration: [1,3].includes(i) ? 'line-through' : 'none'
                }}
                disabled={[1,3].includes(i)}>{t}</button>
            ))}
          </div>

          <div className="field-label">備註</div>
          <textarea className="textarea" placeholder="預約備註 (例: 空腹抽血, 帶藥袋回診...)" style={{minHeight:60, marginBottom:10}}/>

          <button className="btn primary" style={{width:'100%'}}><Icon name="check" size={12}/> 確認預約並發送簡訊</button>

          <div className="section-title">提醒設定<span className="line"/></div>
          <div style={{display:'flex', alignItems:'center', gap:8, padding:'6px 0'}}>
            <span style={{flex:1, fontSize:12}}>24 小時前簡訊提醒</span>
            <label className="switch"><input type="checkbox" defaultChecked/><span className="slider"/></label>
          </div>
          <div style={{display:'flex', alignItems:'center', gap:8, padding:'6px 0'}}>
            <span style={{flex:1, fontSize:12}}>LINE 官方帳號提醒</span>
            <label className="switch"><input type="checkbox" defaultChecked/><span className="slider"/></label>
          </div>
          <div style={{display:'flex', alignItems:'center', gap:8, padding:'6px 0'}}>
            <span style={{flex:1, fontSize:12}}>email 提醒</span>
            <label className="switch"><input type="checkbox"/><span className="slider"/></label>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { RosterView, RosterKpi, ScheduleView });
