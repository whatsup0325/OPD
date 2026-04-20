// ====================================================================
// Patient summary / Chart / Vitals
// ====================================================================
const { useState: uS1, useEffect: uE1 } = React;

function PatientHeader({ p }) {
  return (
    <div style={{display:'grid', gridTemplateColumns:'auto 1fr auto', gap:14, alignItems:'center', padding:'10px 14px', background:'var(--panel-2)', borderBottom:'1px solid var(--border)'}}>
      <div style={{width:48, height:48, borderRadius:10, background:'var(--accent)', color:'#fff', display:'grid', placeItems:'center', fontSize:18, fontWeight:600}}>
        {p.name.slice(0,1)}
      </div>
      <div>
        <div style={{display:'flex', alignItems:'center', gap:10}}>
          <span style={{fontSize:17, fontWeight:600, letterSpacing:'-0.01em'}}>{p.name}</span>
          <span className="chip outline">{p.gender} · {p.age}y</span>
          <span className="chip outline mono">MRN {p.mrn}</span>
          <span className="chip outline mono">DOB {p.dob}</span>
          <span className="chip danger"><Icon name="alert" size={11}/> Penicillin 過敏</span>
        </div>
        <div style={{display:'flex', gap:16, marginTop:4, fontSize:11.5, color:'var(--ink-3)', fontFamily:'var(--mono)'}}>
          <span>H {p.height}cm</span><span>W {p.weight}kg</span><span>BMI {p.bmi}</span><span>Bld {p.bloodType}</span>
          <span>· {p.phone}</span>
        </div>
      </div>
      <div style={{display:'flex', gap:6}}>
        <button className="btn sm"><Icon name="print" size={12}/> 列印</button>
        <button className="btn sm"><Icon name="save" size={12}/> 暫存</button>
        <button className="btn sm primary"><Icon name="check" size={12}/> 送簽結診</button>
      </div>
    </div>
  );
}

function VitalsStrip({ v, status }) {
  const items = [
    { k:'BP',   val: v.bp, unit:'mmHg', st: status.bp },
    { k:'HR',   val: v.pulse, unit:'bpm', st: status.pulse },
    { k:'TEMP', val: v.temp.toFixed(1), unit:'°C', st: status.temp },
    { k:'SpO₂', val: v.spo2, unit:'%', st: status.spo2 },
    { k:'RR',   val: v.rr, unit:'/min', st: 'ok' },
    { k:'PAIN', val: v.pain, unit:'/10', st: 'ok' },
  ];
  return (
    <div style={{display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap:8}}>
      {items.map(it => (
        <div key={it.k} className={`vital ${it.st === 'warn' ? 'warn' : it.st === 'abn' ? 'abn' : ''}`}>
          <div className="lbl">{it.k}</div>
          <div className="val">{it.val}<span className="unit">{it.unit}</span></div>
        </div>
      ))}
    </div>
  );
}

function ChartView({ p }) {
  return (
    <div className="panel" style={{flex:1}}>
      <PatientHeader p={p}/>
      <div className="panel-body" style={{padding: 14}}>
        <div style={{display:'grid', gridTemplateColumns:'1.3fr 1fr', gap:14}}>
          <div>
            <div className="section-title">生命徵象 · 本次就診<span className="line"/></div>
            <VitalsStrip v={p.vitals} status={p.vitalsStatus}/>

            <div className="section-title">主訴 / 現病史 (HPI)<span className="line"/></div>
            <div style={{padding:12, background:'var(--panel-2)', border:'1px solid var(--border)', borderRadius:8, fontSize:13, lineHeight:1.6}}>
              <div style={{fontWeight:600, marginBottom:4}}>CC: {p.currentVisit.cc}</div>
              <div style={{color:'var(--ink-2)'}}>{p.currentVisit.hpi}</div>
            </div>

            <div className="section-title">過往就診紀錄<span className="line"/></div>
            <table className="dtable">
              <thead><tr><th>日期</th><th>科別</th><th>醫師</th><th>診斷</th><th style={{width:'35%'}}>備註</th></tr></thead>
              <tbody>
                {p.visits.map((v,i)=>(
                  <tr key={i}>
                    <td className="num">{v.date}</td>
                    <td>{v.dept}</td>
                    <td>{v.physician}</td>
                    <td>{v.dx}</td>
                    <td className="muted">{v.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <div className="section-title"><Icon name="alert" size={12}/> 過敏史 / Alerts<span className="line"/></div>
            {p.allergies.map((a,i)=>(
              <div key={i} className={`alert ${a.severity === 'severe' ? 'danger' : 'warn'}`} style={{marginBottom:6}}>
                <div className="aicon">!</div>
                <div style={{flex:1}}>
                  <div><b>{a.agent}</b> — {a.reaction}</div>
                  <div className="muted mono" style={{fontSize:11, marginTop:2}}>{a.severity.toUpperCase()} · {a.recordedBy}</div>
                </div>
              </div>
            ))}

            <div className="section-title">問題清單 / Problem List<span className="line"/></div>
            {p.problems.map((pr,i)=>(
              <div key={i} style={{display:'flex', alignItems:'center', gap:8, padding:'8px 10px', background:'var(--panel-2)', border:'1px solid var(--border)', borderRadius:6, marginBottom:4, fontSize:12.5}}>
                <span className="chip outline mono">{pr.icd}</span>
                <span style={{flex:1}}>{pr.dx}</span>
                <span className="muted mono" style={{fontSize:11}}>since {pr.since}</span>
              </div>
            ))}

            <div className="section-title">長期用藥 / Active Medications<span className="line"/></div>
            {p.meds.map((m,i)=>(
              <div key={i} style={{display:'flex', alignItems:'center', gap:8, padding:'8px 10px', background:'var(--panel-2)', border:'1px solid var(--border)', borderRadius:6, marginBottom:4, fontSize:12.5}}>
                <Icon name="pill" size={12}/>
                <span style={{flex:1}}><b>{m.name}</b> <span className="mono muted">{m.dose}</span></span>
                <span className="chip outline" style={{fontSize:10.5}}>{m.sig}</span>
                <span className="muted mono" style={{fontSize:11}}>{m.since}</span>
              </div>
            ))}

            <div className="section-title">ICD-10 問題趨勢<span className="line"/></div>
            <div className="tl-bar">
              {Array.from({length: 24}).map((_,i) => {
                const c = [6,14,18,22].includes(i) ? 'warn' : [10,11].includes(i) ? 'danger' : (i % 3 === 0 ? 'ok' : 'empty');
                return <div key={i} className={`tl-seg ${c}`}/>;
              })}
            </div>
            <div style={{display:'flex', justifyContent:'space-between', fontSize:10.5, fontFamily:'var(--mono)', color:'var(--ink-3)', marginTop:4}}>
              <span>2024/04</span><span>2025/04</span><span>2026/04</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PatientHeader, VitalsStrip, ChartView });
