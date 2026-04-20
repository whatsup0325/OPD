// ============ Clinical data model ============
window.CLINIC_DATA = (() => {

  const queue = [
    { no: 1, name: '王美玲', gender: 'F', age: 58, mrn: '0012845', cc: '血壓控制追蹤', status: 'done', arrived: '08:42', time: '09:00', flags: ['HTN','DM2'] },
    { no: 2, name: '陳建豪', gender: 'M', age: 64, mrn: '0043291', cc: '胸悶 3 天, 活動後加劇', status: 'done', arrived: '08:55', time: '09:10', flags: ['CAD','!'] },
    { no: 3, name: '林淑芬', gender: 'F', age: 42, mrn: '0087214', cc: '咳嗽 2 週, 夜間盜汗', status: 'now', arrived: '09:01', time: '09:20', flags: ['過敏: PCN'] },
    { no: 4, name: '張志明', gender: 'M', age: 71, mrn: '0029841', cc: '左膝疼痛, 需照 X 光', status: 'waiting', arrived: '09:10', time: '09:30', flags: ['OA'] },
    { no: 5, name: '黃雅婷', gender: 'F', age: 29, mrn: '0104582', cc: '頭痛反覆發作, 月經週期相關', status: 'waiting', arrived: '09:18', time: '09:40', flags: [] },
    { no: 6, name: '李怡君', gender: 'F', age: 6, mrn: '0119287', cc: '發燒 38.9°C, 喉嚨痛', status: 'waiting', arrived: '09:22', time: '09:50', flags: ['兒'] },
    { no: 7, name: '吳文彬', gender: 'M', age: 55, mrn: '0038124', cc: '糖尿病回診, HbA1c 追蹤', status: 'waiting', arrived: '09:35', time: '10:00', flags: ['DM2','HTN'] },
    { no: 8, name: '周家慧', gender: 'F', age: 33, mrn: '0098723', cc: '懷孕 18 週產檢', status: 'waiting', arrived: '-', time: '10:10', flags: ['G1P0'] },
    { no: 9, name: '鄭俊宏', gender: 'M', age: 47, mrn: '0055819', cc: '健檢報告解說', status: 'waiting', arrived: '-', time: '10:20', flags: [] },
    { no: 10, name: '楊惠美', gender: 'F', age: 68, mrn: '0017234', cc: '慢箋拿藥 + 膝蓋注射', status: 'waiting', arrived: '-', time: '10:30', flags: ['OA','HTN'] },
    { no: 11, name: '劉大偉', gender: 'M', age: 39, mrn: '0076453', cc: '運動傷害, 右肩拉傷', status: 'waiting', arrived: '-', time: '10:40', flags: [] },
    { no: 12, name: '蔡佳玲', gender: 'F', age: 52, mrn: '0066189', cc: '甲狀腺追蹤', status: 'waiting', arrived: '-', time: '10:50', flags: [] },
  ];

  // Patient 3: 林淑芬 — active
  const activePatient = {
    mrn: '0087214', name: '林淑芬', gender: 'F', age: 42, dob: '1983-11-04',
    id: 'F12345****', phone: '0912-***-482',
    height: 162, weight: 58, bmi: 22.1, bloodType: 'A+',
    allergies: [
      { agent: 'Penicillin', reaction: '蕁麻疹, 臉部腫脹', severity: 'severe', recordedBy: 'Dr. 陳 2019/04' },
      { agent: '海鮮', reaction: '搔癢', severity: 'mild', recordedBy: '病人自述' },
    ],
    problems: [
      { dx: '過敏性鼻炎 Allergic rhinitis', icd: 'J30.9', since: '2015' },
      { dx: '偏頭痛 Migraine w/o aura', icd: 'G43.909', since: '2020' },
    ],
    meds: [
      { name: 'Loratadine', dose: '10mg', sig: 'QD PO PRN', since: '2020/03' },
      { name: 'Propranolol', dose: '20mg', sig: 'BID PO', since: '2022/11' },
    ],
    visits: [
      { date: '2026/03/12', dept: '家醫科', physician: '王大中', dx: '上呼吸道感染', note: '開立症狀治療 5 天' },
      { date: '2025/11/20', dept: '神經內科', physician: '李美華', dx: '偏頭痛急性發作', note: '給予 Sumatriptan' },
      { date: '2025/08/04', dept: '家醫科', physician: '王大中', dx: '健檢諮詢', note: 'LDL 略高, 建議飲食' },
      { date: '2025/05/18', dept: '耳鼻喉科', physician: '周志強', dx: '過敏性鼻炎', note: '鼻噴劑調整' },
    ],
    vitals: { bp: '138/89', pulse: 88, temp: 37.2, spo2: 98, rr: 18, pain: 3 },
    vitalsStatus: { bp: 'warn', pulse: 'ok', temp: 'warn', spo2: 'ok' },
    currentVisit: {
      date: '2026/04/18', time: '09:20', dept: '家醫科 第 3 診', physician: '王大中',
      cc: '咳嗽 2 週, 夜間盜汗, 偶有低燒',
      hpi: '患者訴約 2 週前開始出現乾咳, 起初輕微, 近 3 日加劇, 伴隨夜間盜汗與疲倦感. 量測體溫 37.2°C, 無明顯呼吸困難. 無咳血, 無胸痛. 家中同住者無相似症狀. 近期無出國史.',
    },
  };

  const drugDB = [
    { name: 'Amoxicillin', tw: '安莫西林', form: 'Cap 500mg', route: 'PO', class: '抗生素 / β-lactam', nhi: 'A044532100', interaction: null, allergyWarn: true },
    { name: 'Azithromycin', tw: '阿奇黴素', form: 'Tab 250mg', route: 'PO', class: '抗生素 / macrolide', nhi: 'A045123100' },
    { name: 'Acetaminophen', tw: '普拿疼', form: 'Tab 500mg', route: 'PO', class: '解熱鎮痛', nhi: 'N011000100' },
    { name: 'Ambroxol', tw: '化痰錠', form: 'Tab 30mg', route: 'PO', class: '化痰劑', nhi: 'R005400100' },
    { name: 'Aspirin', tw: '阿斯匹靈', form: 'Tab 100mg', route: 'PO', class: '抗血小板', nhi: 'B001120100', interaction: 'NSAID + 抗凝血劑' },
    { name: 'Atorvastatin', tw: '立普妥', form: 'Tab 20mg', route: 'PO', class: 'Statin 降血脂', nhi: 'C032445100' },
    { name: 'Dextromethorphan', tw: '止咳錠', form: 'Tab 15mg', route: 'PO', class: '止咳', nhi: 'R005201100' },
    { name: 'Levofloxacin', tw: '樂活喜', form: 'Tab 500mg', route: 'PO', class: '抗生素 / fluoroquinolone', nhi: 'A047213100' },
  ];

  const sets = [
    { name: '上呼吸道感染 (URI)', desc: 'Acet + Ambroxol + Dextromethorphan', items: ['Acetaminophen 500mg Q6H PRN','Ambroxol 30mg TID','Dextromethorphan 15mg TID'] },
    { name: '高血壓初診', desc: 'BP 監測 + 基礎血檢', items: ['CBC/DC','BUN/Cr','eGFR','U/A','EKG','家中血壓紀錄'] },
    { name: '糖尿病追蹤', desc: 'HbA1c + 腎功能', items: ['HbA1c','Fasting Glucose','BUN/Cr','U/A','Microalbumin'] },
    { name: '咳嗽 > 2 週', desc: 'CXR + 痰培養', items: ['CXR PA','Sputum Culture','CBC/DC','CRP'] },
  ];

  // Labs (most recent panel)
  const labs = [
    { cat: 'CBC', items: [
      { k: 'WBC', v: 11.3, u: '10³/μL', ref: '4.0–10.0', flag: 'H' },
      { k: 'RBC', v: 4.52, u: '10⁶/μL', ref: '3.8–5.2', flag: '' },
      { k: 'Hb', v: 13.1, u: 'g/dL', ref: '12–16', flag: '' },
      { k: 'Hct', v: 39.2, u: '%', ref: '36–46', flag: '' },
      { k: 'Plt', v: 245, u: '10³/μL', ref: '150–400', flag: '' },
      { k: 'Neut%', v: 78, u: '%', ref: '40–75', flag: 'H' },
      { k: 'Lymph%', v: 15, u: '%', ref: '20–45', flag: 'L' },
    ]},
    { cat: 'Biochem', items: [
      { k: 'CRP', v: 42.5, u: 'mg/L', ref: '< 5', flag: 'H!' },
      { k: 'AST', v: 28, u: 'U/L', ref: '< 40', flag: '' },
      { k: 'ALT', v: 32, u: 'U/L', ref: '< 40', flag: '' },
      { k: 'BUN', v: 12, u: 'mg/dL', ref: '8–20', flag: '' },
      { k: 'Cr', v: 0.82, u: 'mg/dL', ref: '0.5–1.1', flag: '' },
      { k: 'eGFR', v: 88, u: 'mL/min/1.73m²', ref: '> 60', flag: '' },
      { k: 'Na', v: 139, u: 'mmol/L', ref: '135–145', flag: '' },
      { k: 'K', v: 4.1, u: 'mmol/L', ref: '3.5–5.0', flag: '' },
    ]},
    { cat: 'Microbiology', items: [
      { k: 'Sputum Gram', v: 'GPC in chains (few)', u: '', ref: '', flag: '' },
      { k: 'Sputum Culture', v: 'Pending (D+2)', u: '', ref: '', flag: '' },
      { k: 'AFB Smear', v: 'Negative', u: '', ref: '', flag: '' },
      { k: 'TB PCR', v: 'Pending', u: '', ref: '', flag: '' },
    ]},
  ];

  // Radiology report
  const radiology = {
    study: 'CHEST PA, UPRIGHT',
    acc: 'CR20260418-00214',
    date: '2026/04/18 08:55', radiologist: 'Dr. 周光明 (Attending)',
    technique: 'Single PA erect projection of the chest.',
    findings: [
      { normal: true,  text: 'Heart size within normal limits. Cardiothoracic ratio 0.48.' },
      { normal: false, text: 'Patchy ill-defined opacity in the right middle lobe, approximately 2.1 × 1.8 cm.' },
      { normal: true,  text: 'No pleural effusion. No pneumothorax.' },
      { normal: true,  text: 'Mediastinum not widened. Hila unremarkable.' },
      { normal: true,  text: 'Visualized bony thorax intact.' },
    ],
    impression: [
      'Focal consolidation in the right middle lobe — likely community-acquired pneumonia.',
      'Recommend correlation with CBC/CRP and follow-up CXR after treatment.',
    ],
    priors: [
      { date: '2025/11/20', study: 'CXR PA', result: 'WNL' },
      { date: '2024/06/03', study: 'CXR PA', result: 'WNL' },
    ],
  };

  // Appointments 5-day schedule (30-min slots from 08:00 to 17:30)
  const weekDays = [
    { dow: 'MON', n: 14, today: false },
    { dow: 'TUE', n: 15, today: false },
    { dow: 'WED', n: 16, today: false },
    { dow: 'THU', n: 17, today: false },
    { dow: 'FRI', n: 18, today: true },
  ];
  const appts = [
    // MON
    { day: 0, start: '08:30', dur: 30, name: '王美玲', type: '追蹤', color: 'teal' },
    { day: 0, start: '09:00', dur: 60, name: '健檢諮詢 (6人)', type: '群體衛教', color: 'purple' },
    { day: 0, start: '10:30', dur: 30, name: '陳建豪', type: '初診' },
    { day: 0, start: '13:30', dur: 45, name: '會議: ICD-11 訓練', type: '內部', color: 'warn' },
    { day: 0, start: '15:00', dur: 30, name: '林淑芬', type: '追蹤' },
    { day: 0, start: '16:00', dur: 30, name: '鄭俊宏', type: '報告解說', color: 'teal' },
    // TUE
    { day: 1, start: '08:00', dur: 90, name: '晨會 + 病例討論', type: '內部', color: 'warn' },
    { day: 1, start: '10:00', dur: 30, name: '張志明', type: '追蹤' },
    { day: 1, start: '10:30', dur: 30, name: '楊惠美', type: '慢箋' },
    { day: 1, start: '14:00', dur: 60, name: '疫苗諮詢時段', type: '預約', color: 'ok' },
    { day: 1, start: '16:30', dur: 30, name: '劉大偉', type: '追蹤' },
    // WED
    { day: 2, start: '09:00', dur: 30, name: '黃雅婷', type: '追蹤' },
    { day: 2, start: '09:30', dur: 30, name: '吳文彬', type: 'DM 回診' },
    { day: 2, start: '11:00', dur: 30, name: '蔡佳玲', type: '甲狀腺追蹤', color: 'teal' },
    { day: 2, start: '14:30', dur: 120, name: '門診休診 (研習)', type: '', color: 'warn' },
    // THU
    { day: 3, start: '08:30', dur: 30, name: '周家慧', type: '產檢', color: 'purple' },
    { day: 3, start: '09:00', dur: 30, name: '李怡君', type: '兒科', color: 'purple' },
    { day: 3, start: '10:00', dur: 30, name: '林淑芬', type: '回診: CXR' },
    { day: 3, start: '13:30', dur: 60, name: '聯合病例討論', type: '內部', color: 'warn' },
    { day: 3, start: '15:30', dur: 30, name: '王美玲', type: 'BP 追蹤', color: 'teal' },
    // FRI (today) — current open slots
    { day: 4, start: '09:00', dur: 20, name: '王美玲', type: '追蹤', color: 'teal' },
    { day: 4, start: '09:10', dur: 20, name: '陳建豪', type: '初診' },
    { day: 4, start: '09:20', dur: 20, name: '林淑芬', type: '看診中', color: 'accent' },
    { day: 4, start: '09:30', dur: 20, name: '張志明', type: '追蹤' },
    { day: 4, start: '09:40', dur: 20, name: '黃雅婷', type: '初診' },
    { day: 4, start: '09:50', dur: 20, name: '李怡君', type: '兒科', color: 'purple' },
    { day: 4, start: '10:00', dur: 20, name: '吳文彬', type: 'DM 回診' },
    { day: 4, start: '10:20', dur: 20, name: '鄭俊宏', type: '報告解說' },
    { day: 4, start: '10:40', dur: 20, name: '劉大偉', type: '追蹤' },
    { day: 4, start: '13:30', dur: 30, name: '開放時段', type: '可預約', color: 'ok' },
    { day: 4, start: '14:30', dur: 30, name: '開放時段', type: '可預約', color: 'ok' },
    { day: 4, start: '15:30', dur: 30, name: '科內會議', type: '內部', color: 'warn' },
  ];

  const aiSuggest = {
    diagnoses: [
      { dx: 'Community-acquired pneumonia (CAP)', icd: 'J18.9', conf: 84 },
      { dx: 'Acute bronchitis', icd: 'J20.9', conf: 41 },
      { dx: 'Pulmonary tuberculosis — R/O', icd: 'A15.0', conf: 22 },
    ],
    rx: [
      { text: '考慮口服 Amoxicillin 500mg TID × 7d', rationale: 'CAP 輕症, 無 PCN 過敏史衝突請先覆核' , warn: true},
      { text: '替代: Azithromycin 500mg QD × 3d (macrolide)', rationale: '病人對 Penicillin 過敏 — 建議首選' , warn: false},
      { text: 'Acetaminophen 500mg Q6H PRN 退燒止痛', rationale: '症狀治療' , warn: false},
    ],
    labs: [
      'CBC/DC, CRP', 'Sputum Gram + Culture', 'AFB × 3 (>2 週咳嗽建議排除 TB)',
    ],
  };

  return { queue, activePatient, drugDB, sets, labs, radiology, weekDays, appts, aiSuggest };
})();
