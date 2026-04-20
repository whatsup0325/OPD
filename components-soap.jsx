// ====================================================================
// SOAP editor view
// ====================================================================
function SoapBlock({ letter, title, value, onChange, hint, suggestions }) {
  return (
    <div className="soap-block" data-l={letter}>
      <div className="soap-head">
        <div className="soap-letter">{letter}</div>
        <div style={{flex:1}}>
          <div>{title}</div>
        </div>
        {suggestions && (
          <button className="btn xs ghost"><Icon name="sparkle" size={11}/> AI 建議</button>
        )}
        <button className="btn xs ghost"><Icon name="mic" size={11}/></button>
      </div>
      <div className="soap-body">
        <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={hint}/>
      </div>
    </div>
  );
}

function SoapView({ p }) {
  const [S, setS] = uS1(`${p.currentVisit.cc}\n\n${p.currentVisit.hpi}\n\n· 否認胸痛/咳血/呼吸困難\n· 否認出國史, 家中無相似症狀\n· 過敏: Penicillin → 蕁麻疹, 臉部腫脹`);
  const [O, setO] = uS1(`V/S: BP 138/89, HR 88, T 37.2°C, SpO₂ 98%, RR 18\n\nGeneral: 清醒, alert, 無急性病容\nHEENT: 咽部輕微紅腫, tonsils not enlarged\nNeck: supple, no LAP\nChest: rhonchi (+) RLL, wheezing (−)\nHeart: RRR, no murmur\nAbdomen: soft, no tenderness\nExt: no edema, no rash`);
  const [A, setA] = uS1(`1. Community-acquired pneumonia, RML — suspected (J18.9)\n   r/o tuberculosis given >2 weeks cough + night sweats\n2. Allergic rhinitis, controlled (J30.9)\n3. Migraine w/o aura, stable (G43.909)`);
  const [P, setP] = uS1(`1. Order CXR PA (stat), CBC/DC, CRP, sputum Gram + culture, AFB × 3\n2. Empirical Azithromycin 500mg QD × 3 days (avoid β-lactam — PCN allergy)\n3. Acetaminophen 500mg Q6H PRN fever/pain\n4. Ambroxol 30mg TID × 5 days\n5. Rest, hydration, mask, avoid crowded area\n6. Return in 3 days or ER visit if worsening dyspnea / hemoptysis`);

  const [dx, setDx] = uS1([
    { icd: 'J18.9', text: 'Pneumonia, unspecified organism', primary: true },
    { icd: 'G43.909', text: 'Migraine, unspecified, not intractable', primary: false },
  ]);

  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 300px', gap:10, flex:1, minHeight:0}}>
      <div className="panel">
        <PatientHeader p={p}/>
        <div style={{padding:'10px 14px 4px'}}>
          <VitalsStrip v={p.vitals} status={p.vitalsStatus}/>
        </div>
        <div className="panel-body" style={{padding: 14, paddingTop: 4}}>
          <div className="section-title">SOAP 醫囑記錄<span className="line"/>
            <span className="chip outline mono">自動儲存 · 5s 前</span>
          </div>
          <div className="soap">
            <SoapBlock letter="S" title="Subjective · 主訴 / 病史" value={S} onChange={setS} hint="病人主觀敘述..."/>
            <SoapBlock letter="O" title="Objective · 客觀理學檢查 / V.S." value={O} onChange={setO} hint="V.S., PE findings, 檢驗檢查結果..."/>
            <SoapBlock letter="A" title="Assessment · 評估 / Diagnosis" value={A} onChange={setA} suggestions hint="臨床判斷..."/>
            <SoapBlock letter="P" title="Plan · 治療計畫" value={P} onChange={setP} suggestions hint="用藥, 檢查, 衛教, 追蹤..."/>
          </div>

          <div className="section-title">診斷 ICD-10 編碼<span className="line"/></div>
          <div style={{display:'flex', flexDirection:'column', gap:6}}>
            {dx.map((d,i)=>(
              <div key={i} style={{display:'grid', gridTemplateColumns:'auto 100px 1fr auto', gap:10, alignItems:'center', padding:'8px 10px', border:'1px solid var(--border)', borderRadius:6, background: d.primary ? 'var(--accent-soft)' : 'var(--panel)'}}>
                <span className={`chip ${d.primary ? 'accent' : 'outline'}`}>{d.primary ? '主診斷' : '次診斷'}</span>
                <span className="mono" style={{fontSize:12, fontWeight:600}}>{d.icd}</span>
                <span>{d.text}</span>
                <button className="btn xs ghost"><Icon name="x" size={11}/></button>
              </div>
            ))}
            <button className="btn sm ghost" style={{alignSelf:'flex-start'}}><Icon name="plus" size={11}/> 新增診斷</button>
          </div>
        </div>
      </div>
      <AIAssist />
    </div>
  );
}

// AI helper side panel
function AIAssist() {
  const ai = CLINIC_DATA.aiSuggest;
  return (
    <div className="panel">
      <div className="panel-header" style={{background:'linear-gradient(90deg, color-mix(in srgb, var(--purple) 15%, var(--panel-2)), var(--panel-2))'}}>
        <Icon name="sparkle" size={14}/>
        <span className="title">AI 輔助分析</span>
        <span className="chip purple">BETA</span>
      </div>
      <div className="panel-body">
        <div className="ai-card">
          <div className="ai-head"><Icon name="brain" size={12}/> 可能診斷 (DDx)</div>
          {ai.diagnoses.map((d,i)=>(
            <div key={i} className="ai-suggest">
              <div>
                <div style={{fontWeight:600}}>{d.dx}</div>
                <div className="mono muted" style={{fontSize:10.5}}>{d.icd}</div>
              </div>
              <div style={{display:'flex', alignItems:'center', gap:6}}>
                <div style={{width:50, height:6, borderRadius:3, background:'var(--panel-3)', overflow:'hidden'}}>
                  <div style={{width: d.conf + '%', height:'100%', background: d.conf > 70 ? 'var(--ok)' : d.conf > 40 ? 'var(--warn)' : 'var(--ink-4)'}}/>
                </div>
                <span className="conf">{d.conf}%</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{height:10}}/>

        <div className="ai-card">
          <div className="ai-head"><Icon name="pill" size={12}/> 處方建議</div>
          {ai.rx.map((r,i)=>(
            <div key={i} className="ai-suggest" style={{flexDirection:'column', alignItems:'flex-start'}}>
              <div style={{display:'flex', gap:6, alignItems:'center', width:'100%'}}>
                <span style={{flex:1, fontWeight: r.warn ? 500 : 600}}>{r.text}</span>
                {r.warn ? <span className="chip danger">衝突</span> : <span className="chip ok">OK</span>}
              </div>
              <div className="muted" style={{fontSize:11, marginTop:4}}>{r.rationale}</div>
              <div style={{display:'flex', gap:4, marginTop:6, alignSelf:'flex-end'}}>
                <button className="btn xs">略過</button>
                <button className="btn xs primary">帶入處方</button>
              </div>
            </div>
          ))}
        </div>

        <div style={{height:10}}/>

        <div className="ai-card">
          <div className="ai-head"><Icon name="flask" size={12}/> 建議檢查</div>
          {ai.labs.map((l,i)=>(
            <div key={i} className="ai-suggest">
              <span>{l}</span>
              <button className="btn xs"><Icon name="plus" size={10}/></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SoapBlock, SoapView, AIAssist });
