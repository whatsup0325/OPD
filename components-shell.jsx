// ====================================================================
// 門診醫囑系統 — primary components
// ====================================================================
const { useState, useEffect, useRef, useMemo, useCallback } = React;

// -------- Icon ----------
const Icon = ({ name, size = 16, stroke = 1.8, className = '' }) => {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round', className };
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
    bell: <><path d="M6 8a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9Z"/><path d="M10 20a2 2 0 0 0 4 0"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></>,
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>,
    sliders: <><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h10M18 18h2"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="18" r="2"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    list: <><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/></>,
    file: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></>,
    pill: <><path d="M7 17L17 7a5 5 0 0 0-7-7L3 7a5 5 0 0 0 7 7z" transform="rotate(45 12 12)"/><path d="M8.5 8.5l7 7"/></>,
    flask: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7 14h10"/></>,
    chart: <><path d="M3 3v18h18"/><path d="M7 14l3-3 3 3 5-6"/></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-10 8"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></>,
    stethoscope: <><path d="M5 3v6a4 4 0 0 0 8 0V3"/><path d="M5 3h2M13 3h-2"/><path d="M9 13v3a4 4 0 0 0 4 4h0a4 4 0 0 0 4-4v-3"/><circle cx="18" cy="11" r="2"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    x: <><path d="M18 6 6 18M6 6l12 12"/></>,
    check: <path d="m5 12 5 5 10-10"/>,
    chevR: <path d="m9 6 6 6-6 6"/>,
    chevL: <path d="m15 6-6 6 6 6"/>,
    chevD: <path d="m6 9 6 6 6-6"/>,
    pencil: <><path d="M4 20h4L20.5 7.5a2.12 2.12 0 0 0-3-3L5 17z"/><path d="m15 6 3 3"/></>,
    alert: <><path d="M10.3 3.8 1.7 18a2 2 0 0 0 1.7 3h17.2a2 2 0 0 0 1.7-3L13.7 3.8a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></>,
    bolt: <path d="M13 2 3 14h9l-1 8 10-12h-9z"/>,
    heart: <path d="M12 21s-7-4.5-7-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 19 11c0 5.5-7 10-7 10z"/>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 16v-5M12 8h.01"/></>,
    drag: <><circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/></>,
    ruler: <><path d="M2 14L14 2l8 8L10 22z"/><path d="M5 11l2 2M8 8l2 2M11 5l2 2M14 14l2 2M17 11l2 2"/></>,
    zoomIn: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></>,
    zoomOut: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6"/></>,
    hand: <><path d="M18 11V6.5a1.5 1.5 0 0 0-3 0V11M15 11V4.5a1.5 1.5 0 0 0-3 0V11M12 11V5.5a1.5 1.5 0 0 0-3 0V13M9 13V9.5a1.5 1.5 0 0 0-3 0V17a5 5 0 0 0 5 5h2a5 5 0 0 0 5-5v-3a3 3 0 0 0-3-3"/></>,
    rotate: <><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/></>,
    download: <><path d="M12 3v13M7 12l5 5 5-5M4 21h16"/></>,
    save: <><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M7 3v6h9M7 21v-8h10v8"/></>,
    print: <><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></>,
    sparkle: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></>,
    filter: <path d="M3 5h18l-7 9v6l-4-2v-4z"/>,
    send: <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>,
    mic: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    brain: <><path d="M9 4a2 2 0 0 0-2 2 2 2 0 0 0-2 2 3 3 0 0 0 0 6 2 2 0 0 0 2 2 2 2 0 0 0 2 2 2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><path d="M15 4a2 2 0 0 1 2 2 2 2 0 0 1 2 2 3 3 0 0 1 0 6 2 2 0 0 1-2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></>,
    collapse: <path d="M9 3H3v6M21 9V3h-6M3 15v6h6M15 21h6v-6"/>,
    expand: <path d="M3 9V3h6M21 9V3h-6M3 15v6h6M15 21h6v-6"/>,
  };
  return <svg {...p}>{paths[name]}</svg>;
};

// -------- Tabs/labels ----------
const TABS = [
  { id: 'roster', label: '今日門診', icon: 'list' },
  { id: 'chart',  label: '病歷摘要', icon: 'file' },
  { id: 'soap',   label: 'SOAP 醫囑', icon: 'stethoscope' },
  { id: 'rx',     label: '處方', icon: 'pill' },
  { id: 'orders', label: '檢驗檢查', icon: 'flask' },
  { id: 'labs',   label: '檢驗報告', icon: 'chart' },
  { id: 'imaging',label: '影像 / PACS', icon: 'image' },
  { id: 'schedule',label:'預約掛號', icon: 'calendar' },
];

// -------- Top bar ----------
function TopBar({ theme, onToggleTheme, onOpenTweaks, onlineCount, currentPatient }) {
  return (
    <div className="topbar">
      <div className="brand">
        <div className="brand-mark">囑</div>
        <div>門診醫囑系統 <span className="brand-sub">MediOrder · v4.2.1</span></div>
      </div>
      <span className="chip accent"><span className="dot accent"/> 家醫科 第 3 診</span>
      <span className="chip outline">2026/04/18 (五) · 上午診</span>
      <div className="spacer"/>
      <div className="global-search" onClick={(e) => e.currentTarget.querySelector('input').focus()}>
        <Icon name="search" size={14}/>
        <input placeholder="搜尋病歷 / 病人姓名 / 身分證 / 藥品 ..."/>
        <span className="kbd">⌘K</span>
      </div>
      <div className="topbar-actions">
        <button className="icon-btn" title="通知"><Icon name="bell" size={16}/><span className="badge-dot"/></button>
        <button className="icon-btn" title="列印"><Icon name="print" size={16}/></button>
        <button className="icon-btn" onClick={onToggleTheme} title="切換主題">
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16}/>
        </button>
        <button className="icon-btn" onClick={onOpenTweaks} title="Tweaks"><Icon name="sliders" size={16}/></button>
      </div>
      <div className="vdiv"/>
      <div className="user-chip">
        <div className="avatar">王</div>
        <div>
          <div className="name">王大中 醫師</div>
          <div className="dept">DR-08421 · 家醫科</div>
        </div>
      </div>
    </div>
  );
}

// -------- Tab bar ----------
function TabBar({ active, onChange, counts }) {
  return (
    <div className="tabs">
      {TABS.map(t => (
        <button key={t.id} className={`tab ${active === t.id ? 'active' : ''}`} onClick={() => onChange(t.id)}>
          <Icon name={t.icon} size={14}/>
          <span>{t.label}</span>
          {counts[t.id] != null && <span className="tab-count">{counts[t.id]}</span>}
        </button>
      ))}
    </div>
  );
}

// -------- Status bar ----------
function StatusBar({ msg }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  const timeStr = now.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false });
  return (
    <div className="statusbar">
      <span className="dot"/> <span>HIS 連線正常</span>
      <span>·</span><span>健保 IC 讀卡機 READY</span>
      <span>·</span><span>PACS 2.1Gb/s</span>
      <span className="spacer"/>
      <span>{msg || '按 ⌘S 存檔 · ⌘Enter 送簽'}</span>
      <span>·</span><span>{timeStr}</span>
    </div>
  );
}

// -------- Patient Queue (left sidebar) ----------
function QueueSidebar({ active, onSelect, patients, collapsed }) {
  const [filter, setFilter] = useState('all');
  const counts = {
    all: patients.length,
    waiting: patients.filter(p => p.status === 'waiting').length,
    done: patients.filter(p => p.status === 'done').length,
  };
  const filtered = patients.filter(p => filter === 'all' ? true : p.status === filter);

  if (collapsed) {
    return (
      <div className="collapsed-sidebar">
        {patients.slice(0, 10).map(p => (
          <div key={p.no} className={`ic ${active === p.mrn ? 'active' : ''}`} onClick={() => onSelect(p)} title={p.name}>
            <span style={{fontFamily: 'var(--mono)', fontSize: '11px', fontWeight: 600}}>{p.no}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <Icon name="list" size={14}/>
        <span className="title">今日候診</span>
        <span className="sub">{counts.waiting} / {counts.all}</span>
      </div>
      <div style={{padding: '8px 10px 0 10px', display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0}}>
        <div className="seg" style={{flex: 1}}>
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>全部 {counts.all}</button>
          <button className={filter === 'waiting' ? 'active' : ''} onClick={() => setFilter('waiting')}>候診 {counts.waiting}</button>
          <button className={filter === 'done' ? 'active' : ''} onClick={() => setFilter('done')}>已看 {counts.done}</button>
        </div>
      </div>
      <div style={{padding: '8px 10px 4px', flexShrink: 0}}>
        <div className="global-search" style={{width: 'auto', background: 'var(--panel-2)', padding: '4px 8px'}}>
          <Icon name="search" size={12}/>
          <input placeholder="搜尋候診名單..." style={{fontSize: 12}}/>
        </div>
      </div>
      <div style={{padding: '4px 8px 8px', overflow: 'auto', flex: 1}}>
        {filtered.map(p => (
          <div
            key={p.no}
            className={`queue-row ${active === p.mrn ? 'active now' : ''} ${p.status === 'done' ? 'done' : ''} ${p.status === 'now' ? 'now' : ''}`}
            onClick={() => onSelect(p)}
          >
            <div className="queue-num">{p.no}</div>
            <div className="queue-info">
              <div className="queue-name">
                {p.name}
                {p.flags?.includes('!') && <Icon name="alert" size={12} className="" style={{color:'var(--danger)'}}/>}
              </div>
              <div className="queue-meta">
                <span>{p.gender}/{p.age}</span>
                <span>·</span>
                <span>{p.mrn}</span>
                <span>·</span>
                <span>{p.time}</span>
              </div>
            </div>
            <div className="queue-flags">
              {p.status === 'done' && <span className="chip ok" style={{padding:'0 5px'}}><Icon name="check" size={10}/></span>}
              {p.status === 'now'  && <span className="chip accent">看診中</span>}
              {p.flags?.filter(f => f !== '!').slice(0,1).map(f =>
                <span key={f} className={`chip ${f.includes('過敏') ? 'danger' : 'outline'}`} style={{fontSize: 10}}>{f}</span>
              )}
            </div>
          </div>
        ))}
      </div>
      <div style={{padding: '8px 10px', borderTop: '1px solid var(--border)', display: 'flex', gap: 6, flexShrink: 0}}>
        <button className="btn sm" style={{flex: 1}}><Icon name="plus" size={12}/> 加號</button>
        <button className="btn sm ghost"><Icon name="filter" size={12}/></button>
      </div>
    </div>
  );
}

Object.assign(window, { Icon, TABS, TopBar, TabBar, StatusBar, QueueSidebar });
