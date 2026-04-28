import { useState, useEffect, useRef } from "react";

/* ─── GLOBAL STYLES ─────────────────────────────────────────── */
const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --bg:#030912;--bg2:#060F1E;--bg3:#0A1628;--bg4:#0E1E38;
      --a1:#00C8FF;--a2:#00A8D8;--a3:#60E0FF;
      --g1:#00D68F;--g2:#00B876;--g3:#60FFCC;
      --p1:#FF6B00;--p2:#E05800;--p3:#FFB060;
      --r1:#FF3366;--r2:#D02050;--r3:#FF80A0;
      --y1:#FFD600;--y2:#E0B800;--y3:#FFE870;
      --v1:#8B5CF6;--v2:#7040D0;--v3:#C0A0FF;
      --t1:#EEF5FF;--t2:#7090B8;--t3:#2A4060;--t4:#0A1628;
      --br:#0E1E38;--br2:#162848;
    }
    body{background:var(--bg);color:var(--t1);font-family:'Plus Jakarta Sans',sans-serif;overflow:hidden}
    ::-webkit-scrollbar{width:3px;height:3px}
    ::-webkit-scrollbar-track{background:transparent}
    ::-webkit-scrollbar-thumb{background:var(--br2);border-radius:2px}
    @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes pulseGlow{0%,100%{box-shadow:0 0 8px rgba(0,200,255,.3)}50%{box-shadow:0 0 20px rgba(0,200,255,.6)}}
    @keyframes barIn{from{transform:scaleX(0)}to{transform:scaleX(1)}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes typing{from{width:0}to{width:100%}}
    @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
    @keyframes countUp{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}
    @keyframes shimmer{0%{background-position:-400px 0}100%{background-position:400px 0}}
    @keyframes ping{0%{transform:scale(1);opacity:.7}100%{transform:scale(2.2);opacity:0}}
    .fu{animation:fadeUp .4s ease both}
    .fi{animation:fadeIn .3s ease both}
    .c{background:var(--bg2);border:1px solid var(--br);border-radius:14px;
       position:relative;overflow:hidden;transition:border-color .2s,box-shadow .2s}
    .c:hover{border-color:var(--br2)}
    .c::before{content:'';position:absolute;inset:0;pointer-events:none;
      background:radial-gradient(ellipse at 0% 0%,rgba(0,200,255,.03),transparent 70%)}
    .c-a{border-color:rgba(0,200,255,.35)!important}
    .c-g{border-color:rgba(0,214,143,.35)!important}
    .c-p{border-color:rgba(255,107,0,.35)!important}
    .c-r{border-color:rgba(255,51,102,.35)!important}
    .c-y{border-color:rgba(255,214,0,.35)!important}
    .c-v{border-color:rgba(139,92,246,.35)!important}
    .bx{display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:20px;
        font-size:10px;font-weight:700;letter-spacing:.3px;font-family:'IBM Plex Mono',monospace}
    .bt{background:transparent;border:none;cursor:pointer;font-family:'Plus Jakarta Sans',sans-serif;
        border-radius:8px;font-weight:600;transition:all .18s}
    .bt-a{background:linear-gradient(135deg,var(--a2),var(--a1));color:#000;padding:9px 18px;font-size:13px}
    .bt-a:hover{opacity:.9;transform:translateY(-1px);box-shadow:0 6px 20px rgba(0,200,255,.35)}
    .bt-g2{border:1px solid var(--br2)!important;color:var(--t2);padding:8px 14px;font-size:12px}
    .bt-g2:hover{background:var(--bg3);color:var(--t1)}
    .bt-sm{padding:5px 10px;font-size:11px;border-radius:7px}
    .bt-gn{background:rgba(0,214,143,.15);color:var(--g3);border:1px solid rgba(0,214,143,.35)!important}
    .bt-rd{background:rgba(255,51,102,.15);color:var(--r3);border:1px solid rgba(255,51,102,.35)!important}
    .inp{background:var(--bg3);border:1px solid var(--br2);border-radius:9px;padding:9px 13px;
         color:var(--t1);font-family:'Plus Jakarta Sans',sans-serif;font-size:13px;width:100%;
         outline:none;transition:border-color .2s}
    .inp:focus{border-color:var(--a1)}
    .inp::placeholder{color:var(--t3)}
    select.inp option{background:var(--bg3)}
    .tr{display:grid;padding:9px 14px;border-bottom:1px solid var(--br);
        transition:background .12s;cursor:pointer;font-size:12px;align-items:center}
    .tr:hover{background:rgba(0,200,255,.03)}
    .tr:last-child{border-bottom:none}
    .th{display:grid;padding:7px 14px;font-size:10px;color:var(--t3);letter-spacing:.8px;
        text-transform:uppercase;font-family:'IBM Plex Mono',monospace;
        background:var(--bg3);border-bottom:1px solid var(--br2);cursor:default}
    .nav-i{display:flex;align-items:center;gap:9px;padding:9px 12px;border-radius:10px;
           font-size:13px;font-weight:500;cursor:pointer;transition:all .15s;color:var(--t2)}
    .nav-i:hover{background:var(--bg3);color:var(--t1)}
    .nav-i.on{background:linear-gradient(135deg,rgba(0,200,255,.18),rgba(0,200,255,.05));
              color:var(--a1);border:1px solid rgba(0,200,255,.25)}
    .tab{padding:7px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;
         transition:all .18s;border:1px solid transparent;font-family:'Plus Jakarta Sans',sans-serif;
         white-space:nowrap}
    .tab.on{background:linear-gradient(135deg,var(--a2),var(--a1));color:#000}
    .tab:not(.on){color:var(--t2);border-color:var(--br2)}
    .tab:not(.on):hover{background:var(--bg3);color:var(--t1)}
    .mo{font-family:'IBM Plex Mono',monospace}
    .cd{font-family:'Cabinet Grotesk',sans-serif}
    .scroll{overflow-y:auto;overflow-x:auto}
    .tag-a{background:rgba(0,200,255,.14);color:var(--a3);border:1px solid rgba(0,200,255,.3)}
    .tag-g{background:rgba(0,214,143,.14);color:var(--g3);border:1px solid rgba(0,214,143,.3)}
    .tag-p{background:rgba(255,107,0,.14);color:var(--p3);border:1px solid rgba(255,107,0,.3)}
    .tag-r{background:rgba(255,51,102,.14);color:var(--r3);border:1px solid rgba(255,51,102,.3)}
    .tag-y{background:rgba(255,214,0,.14);color:var(--y3);border:1px solid rgba(255,214,0,.3)}
    .tag-v{background:rgba(139,92,246,.14);color:var(--v3);border:1px solid rgba(139,92,246,.3)}
    .bar{height:5px;background:var(--br);border-radius:3px;overflow:hidden}
    .bar-f{height:100%;border-radius:3px;transform-origin:left;animation:barIn .7s ease both}
    .ai-cursor{display:inline-block;width:2px;height:14px;background:var(--a1);
               margin-left:2px;animation:blink 1s step-end infinite;vertical-align:middle}
    .ai-glow{animation:pulseGlow 2s ease-in-out infinite}
  `}</style>
);

/* ═══════════════════════════════════════════════════════════
   DATA & CONSTANTS
═══════════════════════════════════════════════════════════ */
const ANALYTICS_DATA = {
  headcountTrend: [270,278,285,291,305,312,318,325,331,340,344,348],
  months: ["Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des","Jan","Feb","Mar"],
  turnoverByDept: [
    {dept:"Engineering", rate:4.2, prev:5.1},
    {dept:"Sales",       rate:12.8,prev:10.2},
    {dept:"Operations",  rate:8.5, prev:9.1},
    {dept:"Marketing",   rate:6.3, prev:7.8},
    {dept:"Finance",     rate:3.1, prev:3.4},
    {dept:"IT",          rate:5.5, prev:6.2},
    {dept:"HR",          rate:2.8, prev:3.0},
  ],
  salaryBenchmark: [
    {pos:"Backend Engineer",  internal:18500000, market:19200000, gap:-700000},
    {pos:"Marketing Mgr",     internal:22000000, market:21500000, gap:500000},
    {pos:"Finance Analyst",   internal:14000000, market:14800000, gap:-800000},
    {pos:"IT Lead",           internal:24000000, market:23500000, gap:500000},
    {pos:"Eng Manager",       internal:32000000, market:34000000, gap:-2000000},
  ],
  costBreakdown: {
    gajiPokok: 3_450_000_000,
    tunjangan:   720_000_000,
    bpjs:        182_000_000,
    thr:       1_240_000_000,
    lembur:       95_000_000,
    rekrutmen:    48_000_000,
  },
  predictions: [
    {label:"Prediksi Turnover Q2 2026",value:"9.2%",risk:"medium",trend:"up",detail:"Sales dept berisiko tinggi"},
    {label:"Potensi PKWT jadi PKWTT",value:"3 orang",risk:"high",trend:"stable",detail:"Rizky F., Dewi K., Andika P."},
    {label:"Kebutuhan Rekrut Q2",value:"7 posisi",risk:"low",trend:"up",detail:"Engineering 4, Sales 2, Finance 1"},
    {label:"Proyeksi Payroll Mei 2026",value:"Rp 4.21 M",risk:"low",trend:"stable",detail:"+2.1% dari April"},
  ],
  topTalents: [
    {id:"EMP-009",nama:"Agus Susanto",dept:"Engineering",score:94,flight_risk:"low"},
    {id:"EMP-005",nama:"Budi Santoso", dept:"IT",         score:88,flight_risk:"medium"},
    {id:"EMP-007",nama:"Hendra Wijaya",dept:"Sales",      score:82,flight_risk:"high"},
  ],
};

const LMS_COURSES = [
  {id:"C001",title:"Regulasi Ketenagakerjaan Indonesia 2024–2026",
   category:"Compliance",level:"Wajib",duration:"4 jam",
   modules:8,enrolled:312,completed:187,rating:4.7,
   tags:["MK 168/2023","UU 6/2023","PP 35/2021"],
   desc:"Update terbaru peraturan ketenagakerjaan post-Omnibus Law dan Putusan MK 168."},
  {id:"C002",title:"Leadership & People Management",
   category:"Soft Skills",level:"Manager",duration:"8 jam",
   modules:12,enrolled:45,completed:28,rating:4.5,
   tags:["Leadership","Coaching","Feedback"],
   desc:"Program kepemimpinan untuk supervisor dan manager level."},
  {id:"C003",title:"Data Analysis dengan Excel & Python",
   category:"Technical",level:"All Level",duration:"12 jam",
   modules:16,enrolled:89,completed:34,rating:4.8,
   tags:["Excel","Python","Pandas","Visualisasi"],
   desc:"Dari dasar hingga lanjut: analisis data untuk keputusan bisnis."},
  {id:"C004",title:"K3 (Keselamatan & Kesehatan Kerja)",
   category:"Compliance",level:"Wajib",duration:"3 jam",
   modules:6,enrolled:312,completed:256,rating:4.3,
   tags:["UU 1/1970","PP 50/2012","K3"],
   desc:"Pelatihan K3 wajib seluruh karyawan sesuai peraturan."},
  {id:"C005",title:"Customer Service Excellence",
   category:"Soft Skills",level:"Frontline",duration:"6 jam",
   modules:10,enrolled:78,completed:61,rating:4.6,
   tags:["CS","Communication","Handling"],
   desc:"Standar pelayanan pelanggan kelas dunia."},
  {id:"C006",title:"Anti-Gratifikasi & Kode Etik",
   category:"Compliance",level:"Wajib",duration:"2 jam",
   modules:4,enrolled:312,completed:298,rating:4.1,
   tags:["GCG","Kode Etik","Anti-Korupsi"],
   desc:"Tata kelola perusahaan yang baik dan etika bisnis."},
];

const MY_LEARNING = [
  {courseId:"C001",progress:65,lastAccess:"13 Apr 2026",nextModule:"Modul 6: PHK & Pesangon MK 168"},
  {courseId:"C004",progress:100,lastAccess:"10 Apr 2026",nextModule:"Selesai ✓",cert:true},
  {courseId:"C006",progress:100,lastAccess:"8 Apr 2026",nextModule:"Selesai ✓",cert:true},
];

const ESS_MENU = [
  {id:"slip",    icon:"💰", label:"Slip Gaji",      desc:"Lihat & unduh slip gaji bulanan"},
  {id:"cuti",    icon:"🏖️", label:"Ajukan Cuti",   desc:"Ajukan cuti tahunan & izin"},
  {id:"lembur",  icon:"🌙", label:"Klaim Lembur",   desc:"Ajukan & tracking lembur"},
  {id:"profil",  icon:"👤", label:"Update Profil",  desc:"Data pribadi & bank"},
  {id:"bpjs",    icon:"🛡️", label:"Info BPJS",     desc:"Kartu & riwayat klaim"},
  {id:"thr",     icon:"🎁", label:"Info THR",       desc:"Estimasi & status pembayaran"},
  {id:"payslip", icon:"📊", label:"Riwayat Gaji",   desc:"Histori 12 bulan terakhir"},
  {id:"dokumen", icon:"📁", label:"Dokumen Saya",   desc:"Kontrak, sertifikasi, dll"},
];

const REGS = [
  {id:"R001",nama:"UU No. 6/2023",topik:"Ketenagakerjaan (Omnibus Law)",
   status:"aktif",tglEfektif:"31 Mar 2023",impak:"Tinggi",
   modules:["Kontrak Kerja","Upah","PHK","PKWT","Outsourcing"],
   params:{pkwt_max_bulan:60,lembur_max_jam_hari:4,lembur_max_jam_minggu:18},
   changelog:[{tgl:"31 Mar 2023",note:"Berlaku efektif menggantikan UU 13/2003 sebagian"}]},
  {id:"R002",nama:"Putusan MK 168/PUU-XXI/2023",topik:"Revisi 21 Pasal Omnibus Law",
   status:"aktif",tglEfektif:"31 Okt 2024",impak:"Sangat Tinggi",
   modules:["PKWT","Pesangon","PHK","UMP","Lembur","Outsourcing"],
   params:{pkwt_max_kumulatif:60,pesangon_frasa:"paling sedikit",upah_proses:"wajib dibayar"},
   changelog:[
     {tgl:"31 Okt 2024",note:"MK 168 berlaku — 21 pasal Omnibus Law direvisi"},
     {tgl:"14 Apr 2026",note:"UU Ketenagakerjaan baru dalam proses (deadline Okt 2026)"},
   ]},
  {id:"R003",nama:"PMK 168/2023",topik:"PPh 21 Metode TER",
   status:"aktif",tglEfektif:"1 Jan 2024",impak:"Tinggi",
   modules:["Payroll","PPh21"],
   params:{metode:"TER",tabel_count:3,rekonsiliasi:"Desember"},
   changelog:[{tgl:"1 Jan 2024",note:"TER menggantikan metode penghitungan lama"}]},
  {id:"R004",nama:"PP 36/2021",topik:"Pengupahan",
   status:"aktif",tglEfektif:"2 Feb 2021",impak:"Tinggi",
   modules:["Payroll","UMP","Struktur Skala Upah"],
   params:{ump_dki_2026:5396761,formula:"pertumbuhan ekonomi + inflasi + indeks"},
   changelog:[{tgl:"2 Feb 2021",note:"PP pengupahan baru post-Omnibus Law"}]},
  {id:"R005",nama:"UU Ketenagakerjaan Baru",topik:"Pengganti UU 13/2003 + UU 6/2023",
   status:"watch",tglEfektif:"~Okt 2026 (estimasi)",impak:"Sangat Tinggi",
   modules:["Semua modul HR"],
   params:{},
   changelog:[{tgl:"Apr 2026",note:"Dalam proses legislasi — mandat MK 168. Monitoring aktif."}]},
];

const ERP_INTEGRATIONS = [
  {id:"SAP",nama:"SAP HCM",vendor:"SAP SE",status:"connected",lastSync:"14 Apr 2026 08:00",
   endpoints:["Employee Master","Payroll","Cost Center"],
   format:"RFC/BAPI",health:98,latency:"120ms"},
  {id:"ODOO",nama:"Odoo ERP",vendor:"Odoo S.A.",status:"connected",lastSync:"14 Apr 2026 07:45",
   endpoints:["Employees","Leaves","Payslips"],
   format:"REST JSON",health:95,latency:"85ms"},
  {id:"ORACLE",nama:"Oracle HCM Cloud",vendor:"Oracle",status:"pending",lastSync:"—",
   endpoints:["Worker","Compensation","Absence"],
   format:"REST JSON",health:0,latency:"—"},
  {id:"CUSTOM",nama:"Custom Internal ERP",vendor:"Internal",status:"connected",lastSync:"14 Apr 2026 08:15",
   endpoints:["Finance GL","Cost Allocation","Budget"],
   format:"REST JSON",health:100,latency:"22ms"},
];

const API_LOGS = [
  {time:"08:15:42",method:"POST",endpoint:"/api/v1/payroll/sync",status:200,ms:145,source:"Custom ERP"},
  {time:"08:14:11",method:"GET", endpoint:"/api/v1/employees",   status:200,ms:82, source:"SAP HCM"},
  {time:"08:12:03",method:"PUT", endpoint:"/api/v1/leaves/APL-004",status:200,ms:93,source:"Odoo"},
  {time:"08:10:55",method:"POST",endpoint:"/api/v1/payroll/run", status:201,ms:3240,source:"Internal"},
  {time:"08:09:12",method:"GET", endpoint:"/api/v1/employees/EMP-007",status:404,ms:45,source:"Oracle"},
  {time:"08:07:44",method:"GET", endpoint:"/api/v1/regulations",status:200,ms:38, source:"Internal"},
];

/* ─── HELPERS ─────────────────────────────────────────────── */
const fmt  = n => new Intl.NumberFormat("id-ID").format(n);
const fmtM = n => n>=1e9?`Rp ${(n/1e9).toFixed(2)} M`:n>=1e6?`Rp ${(n/1e6).toFixed(1)} jt`:`Rp ${fmt(n)}`;

const GRADS = [
  "linear-gradient(135deg,#00C8FF,#00A8D8)","linear-gradient(135deg,#00D68F,#00B876)",
  "linear-gradient(135deg,#FF6B00,#E05800)","linear-gradient(135deg,#FF3366,#D02050)",
  "linear-gradient(135deg,#8B5CF6,#7040D0)","linear-gradient(135deg,#FFD600,#E0B800)",
  "linear-gradient(135deg,#00C8FF,#8B5CF6)","linear-gradient(135deg,#00D68F,#00C8FF)",
];
function Av({idx,ini,size=32}){
  return (
    <div style={{width:size,height:size,borderRadius:"50%",flexShrink:0,
      background:GRADS[idx%8],display:"flex",alignItems:"center",
      justifyContent:"center",fontSize:size*.32,fontWeight:700,
      color:"#fff",fontFamily:"'Cabinet Grotesk',sans-serif"}}>
      {ini}
    </div>
  );
}
function ini(n){ return n.split(" ").map(x=>x[0]).join("").slice(0,2).toUpperCase(); }

/* ═══════════════════════════════════════════════════════════
   MODUL ANALYTICS AI
═══════════════════════════════════════════════════════════ */
function ModulAnalytics(){
  const [tab,setTab] = useState("dashboard");
  const [aiInput,setAiInput] = useState("");
  const [aiMessages,setAiMessages] = useState([
    {role:"ai",text:"Halo! Saya HR Analytics AI HRKu. Tanyakan apa saja soal data karyawan, tren, atau prediksi HR. Contoh: \"Dept mana yang turnovernya paling tinggi?\" atau \"Berapa proyeksi payroll bulan depan?\""},
  ]);
  const [aiLoading,setAiLoading] = useState(false);
  const [streamText,setStreamText] = useState("");
  const chatRef = useRef(null);

  const AI_RESPONSES = {
    "turnover": "📊 Berdasarkan data Q1 2026:\n\n• **Sales** = 12.8% → tertinggi, naik dari 10.2% (⚠️)\n• **Operations** = 8.5% → di atas rata-rata industri\n• **Engineering** = 4.2% → turun dari 5.1% (✓)\n\nRekomendasi: Lakukan stay interview di Sales dept, review kompensasi vs benchmark pasar.",
    "pkwt": "⚖️ Alert PKWT — MK 168/2023:\n\n• **Rizky Firmansyah** — 42/60 bln (70%) — 18 bulan sisa — 🔴 Kritis\n• **Andika Prasetyo** — 28/60 bln (47%) — 32 bln sisa — 🟡 Warning\n• **Lina Marliana** — 22/60 bln (37%) — 38 bln sisa — 🟢 Watch\n\nMK 168/2023: Jika melewati 60 bulan kumulatif, otomatis PKWTT demi hukum.",
    "payroll": "💰 Proyeksi Payroll Mei 2026:\n\n• Estimasi gross: **Rp 4.98 M** (+2.1%)\n• PPh 21 TER: Rp 340 jt\n• BPJS total: Rp 300 jt\n• THR sudah selesai (Maret)\n• Nett karyawan: ~**Rp 4.21 M**\n\nFaktor naik: 2 karyawan baru onboarding Mei.",
    "default": "📈 Saya menemukan beberapa insight relevan dari data HRKu:\n\n• Total karyawan aktif: **348** (+2.1% MoM)\n• Compliance score: **87/100**\n• 2 kontrak PKWT kritis dalam 30 hari\n• Payroll April berstatus Approved\n\nMau tanya lebih spesifik tentang topik tertentu?",
  };

  const sendMessage = () => {
    if(!aiInput.trim()) return;
    const userMsg = aiInput;
    setAiInput("");
    setAiMessages(msgs=>[...msgs,{role:"user",text:userMsg}]);
    setAiLoading(true);

    let response = AI_RESPONSES.default;
    const lower = userMsg.toLowerCase();
    if(lower.includes("turnover") || lower.includes("resign")) response = AI_RESPONSES.turnover;
    else if(lower.includes("pkwt") || lower.includes("kontrak")) response = AI_RESPONSES.pkwt;
    else if(lower.includes("payroll") || lower.includes("gaji") || lower.includes("proyeksi")) response = AI_RESPONSES.payroll;

    // Simulate streaming
    let i=0;
    setStreamText("");
    const interval = setInterval(()=>{
      i += 3;
      setStreamText(response.slice(0,i));
      if(i>=response.length){
        clearInterval(interval);
        setAiMessages(msgs=>[...msgs,{role:"ai",text:response}]);
        setStreamText("");
        setAiLoading(false);
      }
    },15);
  };

  useEffect(()=>{
    if(chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  },[aiMessages,streamText]);

  const D = ANALYTICS_DATA;
  const maxHC = Math.max(...D.headcountTrend);
  const costTotal = Object.values(D.costBreakdown).reduce((a,b)=>a+b,0);

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100%",overflow:"hidden",minWidth:0}}>
      <div style={{padding:"8px 16px",borderBottom:"1px solid var(--br)",display:"flex",gap:6,flexWrap:"wrap"}}>
        {[{id:"dashboard",l:"📊 Dashboard"},{id:"ai",l:"🤖 AI Assistant"},{id:"benchmark",l:"💹 Benchmark"}].map(t=>(
          <button key={t.id} className={`tab ${tab===t.id?"on":""}`}
            onClick={()=>setTab(t.id)}>{t.l}</button>
        ))}
      </div>

      {/* ── DASHBOARD ── */}
      {tab==="dashboard"&&(
        <div className="scroll" style={{flex:1,padding:"14px 16px",overflowY:"auto"}}>
          {/* Predictions row */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:10,marginBottom:14}}>
            {D.predictions.map((p,i)=>{
              const rc={high:"var(--r3)",medium:"var(--p3)",low:"var(--g3)"}[p.risk];
              return (
                <div key={i} className={`c fu c-${p.risk==="high"?"r":p.risk==="medium"?"p":"g"}`}
                  style={{padding:"14px 16px",animationDelay:`${i*60}ms`}}>
                  <div style={{fontSize:10,color:"var(--t3)",marginBottom:6}}>{p.label}</div>
                  <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:24,fontWeight:800,
                    color:rc,lineHeight:1,marginBottom:4}}>{p.value}</div>
                  <div style={{fontSize:10,color:"var(--t2)"}}>{p.detail}</div>
                  <div style={{display:"flex",gap:6,marginTop:8}}>
                    <span className="bx" style={{background:`${rc}18`,color:rc,border:`1px solid ${rc}40`,fontSize:9}}>
                      {p.risk.toUpperCase()} RISK
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:12,marginBottom:12}}>
            {/* Turnover chart */}
            <div className="c" style={{padding:14}}>
              <div style={{fontWeight:700,fontSize:13,marginBottom:12,color:"var(--a1)"}}>
                📉 Turnover Rate per Departemen
              </div>
              {D.turnoverByDept.sort((a,b)=>b.rate-a.rate).map((d,i)=>(
                <div key={i} style={{marginBottom:9}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                    <span style={{fontSize:12}}>{d.dept}</span>
                    <div style={{display:"flex",gap:8,alignItems:"center"}}>
                      <span className="mo" style={{fontSize:10,color:"var(--t3)"}}>{d.prev}%</span>
                      <span className="mo" style={{fontSize:12,fontWeight:700,
                        color:d.rate>d.prev?"var(--r3)":d.rate<d.prev?"var(--g3)":"var(--t2)"}}>
                        {d.rate}%
                      </span>
                      <span style={{fontSize:10}}>{d.rate>d.prev?"↑":"↓"}</span>
                    </div>
                  </div>
                  <div className="bar">
                    <div className="bar-f" style={{width:`${(d.rate/15)*100}%`,
                      background:d.rate>10?"linear-gradient(90deg,var(--r2),var(--r1))":
                                 d.rate>6?"linear-gradient(90deg,var(--p2),var(--p1))":
                                          "linear-gradient(90deg,var(--g2),var(--g1))"}}/>
                  </div>
                </div>
              ))}
            </div>

            {/* Headcount trend */}
            <div className="c" style={{padding:14}}>
              <div style={{fontWeight:700,fontSize:13,marginBottom:6,color:"var(--a1)"}}>
                📈 Headcount Trend 12 Bulan
              </div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:12}}>
                <span style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:36,fontWeight:800}}>348</span>
                <span className="bx tag-g">▲ +78 YTD</span>
              </div>
              {/* SVG line chart */}
              <svg width="100%" height={80} viewBox="0 0 320 80" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="hcGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00C8FF" stopOpacity=".3"/>
                    <stop offset="100%" stopColor="#00C8FF" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                {/* Area fill */}
                <path d={`M${D.headcountTrend.map((v,i)=>`${i*(320/11)},${80-((v-265)/90)*70}`).join(" L")} L320,80 L0,80 Z`}
                  fill="url(#hcGrad)"/>
                {/* Line */}
                <polyline
                  points={D.headcountTrend.map((v,i)=>`${i*(320/11)},${80-((v-265)/90)*70}`).join(" ")}
                  fill="none" stroke="#00C8FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                {/* Dots */}
                {D.headcountTrend.map((v,i)=>(
                  <circle key={i} cx={i*(320/11)} cy={80-((v-265)/90)*70} r="3"
                    fill={i===D.headcountTrend.length-1?"#00C8FF":"transparent"}
                    stroke={i===D.headcountTrend.length-1?"#00C8FF":"transparent"} strokeWidth="2"/>
                ))}
              </svg>
              <div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
                {D.months.filter((_,i)=>i%3===0).map(m=>(
                  <span key={m} className="mo" style={{fontSize:9,color:"var(--t3)"}}>{m}</span>
                ))}
              </div>
            </div>

            {/* Top talents */}
            <div className="c" style={{padding:14}}>
              <div style={{fontWeight:700,fontSize:13,marginBottom:12,color:"var(--a1)"}}>
                ⭐ Top Talents — Flight Risk
              </div>
              {D.topTalents.map((t,i)=>{
                const rc={low:"var(--g3)",medium:"var(--p3)",high:"var(--r3)"}[t.flight_risk];
                return (
                  <div key={i} style={{display:"flex",gap:10,padding:"9px 0",
                    borderBottom:i<D.topTalents.length-1?"1px solid var(--br)":"none"}}>
                    <Av idx={i} ini={ini(t.nama)} size={34}/>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:700,fontSize:12}}>{t.nama}</div>
                      <div style={{fontSize:10,color:"var(--t2)"}}>{t.dept}</div>
                      <div className="bar" style={{marginTop:5}}>
                        <div className="bar-f" style={{width:`${t.score}%`,
                          background:"linear-gradient(90deg,var(--v2),var(--v1))"}}/>
                      </div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:20,
                        fontWeight:800,color:"var(--v1)"}}>{t.score}</div>
                      <span className="bx" style={{fontSize:9,color:rc,
                        background:`${rc}18`,border:`1px solid ${rc}40`}}>
                        {t.flight_risk.toUpperCase()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cost breakdown */}
          <div className="c c-y" style={{padding:14}}>
            <div style={{fontWeight:700,fontSize:13,marginBottom:12,color:"var(--y1)"}}>
              💸 Struktur Biaya HR — Total: {fmtM(costTotal)}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(130px, 1fr))",gap:10}}>
              {Object.entries(D.costBreakdown).map(([k,v],i)=>{
                const labels={gajiPokok:"Gaji Pokok",tunjangan:"Tunjangan",bpjs:"BPJS",
                              thr:"THR",lembur:"Lembur",rekrutmen:"Rekrutmen"};
                const pct = Math.round((v/costTotal)*100);
                return (
                  <div key={k} style={{textAlign:"center",padding:10,background:"var(--bg3)",
                    borderRadius:10,border:"1px solid var(--br2)"}}>
                    <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:20,
                      fontWeight:800,color:"var(--y1)"}}>{pct}%</div>
                    <div style={{fontSize:10,color:"var(--t3)",marginTop:2}}>{labels[k]}</div>
                    <div className="mo" style={{fontSize:10,color:"var(--t2)",marginTop:2}}>{fmtM(v)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── AI ASSISTANT ── */}
      {tab==="ai"&&(
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          {/* Chat area */}
          <div ref={chatRef} className="scroll"
            style={{flex:1,padding:"14px 16px",overflowY:"auto",display:"flex",flexDirection:"column",gap:12}}>
            {aiMessages.map((msg,i)=>(
              <div key={i} style={{display:"flex",gap:10,
                justifyContent:msg.role==="user"?"flex-end":"flex-start",
                animation:`fadeUp .3s ease ${i*30}ms both`}}>
                {msg.role==="ai"&&(
                  <div style={{width:32,height:32,borderRadius:10,flexShrink:0,
                    background:"linear-gradient(135deg,var(--a2),var(--v2))",
                    display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}
                    className="ai-glow">🤖</div>
                )}
                <div style={{maxWidth:"72%",padding:"10px 14px",borderRadius:12,
                  background:msg.role==="user"?"linear-gradient(135deg,var(--a2),var(--a1))":"var(--bg3)",
                  border:msg.role==="ai"?"1px solid var(--br2)":"none",
                  color:msg.role==="user"?"#000":"var(--t1)",
                  borderRadius:msg.role==="user"?"12px 12px 2px 12px":"12px 12px 12px 2px"}}>
                  <div style={{fontSize:12,lineHeight:1.7,whiteSpace:"pre-wrap"}}>
                    {msg.text.split("**").map((part,pi)=>
                      pi%2===1 ? <strong key={pi} style={{color:msg.role==="user"?"#000":"var(--a1)"}}>{part}</strong>
                               : <span key={pi}>{part}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {/* Streaming response */}
            {aiLoading&&streamText&&(
              <div style={{display:"flex",gap:10}}>
                <div style={{width:32,height:32,borderRadius:10,flexShrink:0,
                  background:"linear-gradient(135deg,var(--a2),var(--v2))",
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}
                  className="ai-glow">🤖</div>
                <div style={{maxWidth:"72%",padding:"10px 14px",borderRadius:"12px 12px 12px 2px",
                  background:"var(--bg3)",border:"1px solid var(--br2)"}}>
                  <div style={{fontSize:12,lineHeight:1.7,whiteSpace:"pre-wrap"}}>
                    {streamText.split("**").map((part,pi)=>
                      pi%2===1 ? <strong key={pi} style={{color:"var(--a1)"}}>{part}</strong>
                               : <span key={pi}>{part}</span>
                    )}
                    <span className="ai-cursor"/>
                  </div>
                </div>
              </div>
            )}
            {aiLoading&&!streamText&&(
              <div style={{display:"flex",gap:10}}>
                <div style={{width:32,height:32,borderRadius:10,
                  background:"linear-gradient(135deg,var(--a2),var(--v2))",
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🤖</div>
                <div style={{padding:"12px 16px",background:"var(--bg3)",
                  border:"1px solid var(--br2)",borderRadius:"12px 12px 12px 2px",
                  display:"flex",gap:6,alignItems:"center"}}>
                  {[0,1,2].map(i=>(
                    <div key={i} style={{width:7,height:7,borderRadius:"50%",background:"var(--a1)",
                      animation:`blink 1.2s ${i*0.3}s ease-in-out infinite`}}/>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div style={{padding:"8px 16px",borderTop:"1px solid var(--br)",display:"flex",gap:6,flexWrap:"wrap"}}>
            {["Dept mana turnover tertinggi?","Status PKWT kritis?","Proyeksi payroll bulan depan"].map(q=>(
              <button key={q} className="bt bt-sm" onClick={()=>{setAiInput(q);}}
                style={{border:"1px solid var(--br2)",color:"var(--t2)",fontSize:11,padding:"4px 10px"}}>
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={{padding:"10px 16px",borderTop:"1px solid var(--br)",
            display:"flex",gap:10,alignItems:"center"}}>
            <input className="inp" value={aiInput}
              onChange={e=>setAiInput(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&sendMessage()}
              placeholder="Tanya tentang data HR, prediksi, compliance... (Enter untuk kirim)"
              style={{flex:1}}/>
            <button className="bt bt-a" onClick={sendMessage} disabled={!aiInput.trim()||aiLoading}
              style={{padding:"9px 16px",flexShrink:0}}>
              {aiLoading?"...":"Kirim →"}
            </button>
          </div>
        </div>
      )}

      {/* ── BENCHMARK ── */}
      {tab==="benchmark"&&(
        <div className="scroll" style={{flex:1,padding:"14px 16px",overflowY:"auto"}}>
          <div style={{marginBottom:12,padding:"10px 14px",borderRadius:8,
            background:"rgba(0,200,255,.08)",border:"1px solid rgba(0,200,255,.2)"}}>
            <div style={{fontSize:11,color:"var(--a1)"}}>
              📊 Perbandingan gaji internal vs market rate (sumber: survey industri Q1 2026)
            </div>
          </div>
          <div className="th" style={{gridTemplateColumns:"2fr 1fr 1fr 1fr 80px",borderRadius:"8px 8px 0 0"}}>
            <span>Posisi</span><span>Internal</span><span>Market</span><span>Gap</span><span>Status</span>
          </div>
          <div className="c" style={{borderRadius:"0 0 8px 8px"}}>
            {D.salaryBenchmark.map((row,i)=>(
              <div key={i} className="tr fu" style={{gridTemplateColumns:"2fr 1fr 1fr 1fr 80px",
                animationDelay:`${i*50}ms`}}>
                <span style={{fontWeight:600,fontSize:12}}>{row.pos}</span>
                <span className="mo" style={{fontSize:11}}>{fmtM(row.internal)}</span>
                <span className="mo" style={{fontSize:11,color:"var(--t2)"}}>{fmtM(row.market)}</span>
                <span className="mo" style={{fontSize:12,fontWeight:700,
                  color:row.gap<0?"var(--r3)":"var(--g3)"}}>
                  {row.gap<0?"-":"+"}
                  {fmtM(Math.abs(row.gap))}
                </span>
                <span className={`bx ${row.gap<-1000000?"tag-r":row.gap>0?"tag-g":"tag-y"}`}>
                  {row.gap<-1000000?"Di bawah":row.gap>0?"Kompetitif":"OK"}
                </span>
              </div>
            ))}
          </div>
          <div className="c c-r" style={{padding:12,marginTop:12}}>
            <div style={{fontSize:11,color:"var(--r3)",fontWeight:600,marginBottom:4}}>
              ⚠ Perhatian: 2 posisi gaji internal di bawah market rate
            </div>
            <div style={{fontSize:11,color:"var(--t2)"}}>
              Finance Analyst (-Rp 800rb) dan Engineering Manager (-Rp 2 jt) berpotensi meningkatkan flight risk.
              Rekomendasi: Review struktur gaji di 2 posisi ini dalam salary review Q2 2026.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MODUL LMS
═══════════════════════════════════════════════════════════ */
function ModulLMS(){
  const [tab,setTab] = useState("katalog");
  const [selCourse,setSelCourse] = useState(null);
  const [enrolledCourses,setEnrolledCourses] = useState(MY_LEARNING.map(l=>l.courseId));

  const enroll = (id) => setEnrolledCourses(e=>[...e,id]);
  const course = LMS_COURSES.find(c=>c.id===selCourse);

  return (
    <div style={{display:"flex",height:"100%",overflow:"hidden"}}>
      {/* Left: catalog or my learning */}
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",
        borderRight:selCourse?"1px solid var(--br)":"none"}}>
        <div style={{padding:"10px 14px",borderBottom:"1px solid var(--br)",display:"flex",gap:6,alignItems:"center"}}>
          {[{id:"katalog",l:"📚 Katalog"},{id:"mylearning",l:"🎓 Pembelajaran Saya"},{id:"laporan",l:"📊 Laporan"}].map(t=>(
            <button key={t.id} className={`tab ${tab===t.id?"on":""}`}
              onClick={()=>setTab(t.id)}>{t.l}</button>
          ))}
          <div style={{flex:1}}/>
          <input className="inp" placeholder="🔍 Cari kursus..."
            style={{width:200,padding:"6px 12px",fontSize:12}}/>
        </div>

        {tab==="katalog"&&(
          <div className="scroll" style={{flex:1,padding:14,overflowY:"auto"}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:12}}>
              {LMS_COURSES.map((c,i)=>{
                const myLearn = MY_LEARNING.find(l=>l.courseId===c.id);
                const isEnrolled = enrolledCourses.includes(c.id);
                const completePct = Math.round((c.completed/c.enrolled)*100);
                return (
                  <div key={c.id} className={`c fu ${c.category==="Compliance"?"c-a":c.category==="Technical"?"c-g":"c-v"}`}
                    style={{padding:16,cursor:"pointer",animationDelay:`${i*60}ms`}}
                    onClick={()=>setSelCourse(selCourse===c.id?null:c.id)}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                      <span className={`bx ${c.category==="Compliance"?"tag-a":c.category==="Technical"?"tag-g":"tag-v"}`}>
                        {c.category}
                      </span>
                      <div style={{display:"flex",gap:4,alignItems:"center"}}>
                        <span style={{fontSize:12}}>⭐</span>
                        <span className="mo" style={{fontSize:11,color:"var(--t2)"}}>{c.rating}</span>
                      </div>
                    </div>
                    <div style={{fontWeight:700,fontSize:13,lineHeight:1.4,marginBottom:6}}>{c.title}</div>
                    <div style={{fontSize:11,color:"var(--t2)",marginBottom:10,lineHeight:1.5}}>{c.desc}</div>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>
                      {c.tags.slice(0,3).map(tag=>(
                        <span key={tag} className="bx tag-a" style={{fontSize:9}}>{tag}</span>
                      ))}
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                      <span style={{fontSize:11,color:"var(--t2)"}}>⏱ {c.duration}</span>
                      <span style={{fontSize:11,color:"var(--t2)"}}>📖 {c.modules} modul</span>
                      <span style={{fontSize:11,color:"var(--t2)"}}>👥 {c.enrolled}</span>
                    </div>
                    {/* Progress or enroll */}
                    {myLearn ? (
                      <div>
                        <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                          <span style={{fontSize:10,color:"var(--t2)"}}>Progress saya</span>
                          <span className="mo" style={{fontSize:10,color:"var(--a1)"}}>{myLearn.progress}%</span>
                        </div>
                        <div className="bar">
                          <div className="bar-f" style={{width:`${myLearn.progress}%`,
                            background:"linear-gradient(90deg,var(--a2),var(--a1))"}}/>
                        </div>
                        {myLearn.cert&&(
                          <div style={{marginTop:6,padding:"4px 8px",borderRadius:6,
                            background:"rgba(0,214,143,.12)",border:"1px solid rgba(0,214,143,.3)",
                            fontSize:10,color:"var(--g1)",textAlign:"center"}}>
                            🏆 Sertifikat Diperoleh
                          </div>
                        )}
                      </div>
                    ) : (
                      <button className={`bt ${c.level==="Wajib"?"bt-a":"bt-gn"}`}
                        style={{width:"100%",padding:"8px",fontSize:12}}
                        onClick={(e)=>{e.stopPropagation();enroll(c.id);}}>
                        {c.level==="Wajib"?"⚠ Wajib Ikuti":"+ Daftar Kursus"}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab==="mylearning"&&(
          <div className="scroll" style={{flex:1,padding:14,overflowY:"auto"}}>
            {MY_LEARNING.map((ml,i)=>{
              const c = LMS_COURSES.find(x=>x.id===ml.courseId);
              if(!c) return null;
              return (
                <div key={i} className="c fu" style={{padding:14,marginBottom:10,
                  animationDelay:`${i*80}ms`,cursor:"pointer"}}
                  onClick={()=>setSelCourse(c.id)}>
                  <div style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:10}}>
                    <div style={{width:44,height:44,borderRadius:10,flexShrink:0,
                      background:GRADS[i],display:"flex",alignItems:"center",
                      justifyContent:"center",fontSize:22}}>
                      {c.category==="Compliance"?"📋":c.category==="Technical"?"💻":"🎯"}
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:700,fontSize:13,marginBottom:3}}>{c.title}</div>
                      <div style={{fontSize:11,color:"var(--t2)"}}>
                        Akses terakhir: {ml.lastAccess}
                      </div>
                    </div>
                    {ml.cert&&<span className="bx tag-g">🏆 Selesai</span>}
                  </div>
                  <div style={{marginBottom:6,fontSize:11,color:"var(--a1)"}}>
                    ▶ {ml.nextModule}
                  </div>
                  <div className="bar">
                    <div className="bar-f" style={{width:`${ml.progress}%`,
                      background:ml.progress===100?"linear-gradient(90deg,var(--g2),var(--g1))":
                                                   "linear-gradient(90deg,var(--a2),var(--a1))"}}/>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
                    <span className="mo" style={{fontSize:10,color:"var(--t3)"}}>{ml.progress}% selesai</span>
                    {ml.progress<100&&(
                      <button className="bt bt-a bt-sm" onClick={e=>{e.stopPropagation();}}>
                        Lanjutkan →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab==="laporan"&&(
          <div className="scroll" style={{flex:1,padding:14,overflowY:"auto"}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))",gap:10,marginBottom:14}}>
              {[
                {l:"Total Enrollment",v:LMS_COURSES.reduce((a,c)=>a+c.enrolled,0),c:"var(--a1)"},
                {l:"Completion Rate",v:"74%",c:"var(--g1)"},
                {l:"Kursus Wajib Selesai",v:"94%",c:"var(--y1)"},
              ].map((s,i)=>(
                <div key={i} className="c" style={{padding:14,textAlign:"center"}}>
                  <div className="mo" style={{fontSize:9,color:"var(--t3)",letterSpacing:.7,marginBottom:6}}>{s.l}</div>
                  <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:32,fontWeight:800,color:s.c}}>{s.v}</div>
                </div>
              ))}
            </div>
            <div className="th" style={{gridTemplateColumns:"2fr 80px 80px 80px 80px",borderRadius:"8px 8px 0 0"}}>
              <span>Kursus</span><span>Enrolled</span><span>Selesai</span><span>%</span><span>Rating</span>
            </div>
            <div className="c" style={{borderRadius:"0 0 8px 8px"}}>
              {LMS_COURSES.map((c,i)=>(
                <div key={i} className="tr" style={{gridTemplateColumns:"2fr 80px 80px 80px 80px"}}>
                  <div>
                    <div style={{fontWeight:600,fontSize:12}}>{c.title}</div>
                    <span className={`bx ${c.category==="Compliance"?"tag-a":c.category==="Technical"?"tag-g":"tag-v"}`}
                      style={{fontSize:9}}>{c.category}</span>
                  </div>
                  <span className="mo" style={{fontSize:11}}>{c.enrolled}</span>
                  <span className="mo" style={{fontSize:11,color:"var(--g1)"}}>{c.completed}</span>
                  <span className="mo" style={{fontSize:11,fontWeight:700,
                    color:Math.round((c.completed/c.enrolled)*100)>80?"var(--g1)":"var(--p1)"}}>
                    {Math.round((c.completed/c.enrolled)*100)}%
                  </span>
                  <span className="mo" style={{fontSize:11,color:"var(--y1)"}}>⭐{c.rating}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right: course detail */}
      {course&&(
        <div style={{width:300,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          <div style={{padding:"12px 14px",borderBottom:"1px solid var(--br)",
            display:"flex",gap:8,alignItems:"center",background:"var(--bg2)"}}>
            <div style={{flex:1,fontWeight:700,fontSize:13}}>{course.title}</div>
            <button className="bt bt-g2 bt-sm" onClick={()=>setSelCourse(null)}>✕</button>
          </div>
          <div className="scroll" style={{flex:1,padding:14}}>
            <div className="c" style={{padding:12,marginBottom:12}}>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(120px, 1fr))",gap:8}}>
                {[
                  {l:"Level",v:course.level},{l:"Durasi",v:course.duration},
                  {l:"Modul",v:`${course.modules} modul`},{l:"Rating",v:`⭐ ${course.rating}`},
                ].map((r,i)=>(
                  <div key={i} style={{padding:"7px",background:"var(--bg3)",borderRadius:7}}>
                    <div style={{fontSize:9,color:"var(--t3)",marginBottom:2}}>{r.l}</div>
                    <div className="mo" style={{fontSize:11,color:"var(--t1)",fontWeight:600}}>{r.v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{fontWeight:700,fontSize:12,marginBottom:8}}>Modul Kursus</div>
            {Array.from({length:course.modules}).map((_,i)=>{
              const ml = MY_LEARNING.find(l=>l.courseId===course.id);
              const doneModules = ml ? Math.floor((ml.progress/100)*course.modules) : 0;
              return (
                <div key={i} style={{display:"flex",gap:8,padding:"7px 0",
                  borderBottom:i<course.modules-1?"1px solid var(--br)":"none"}}>
                  <div style={{width:20,height:20,borderRadius:"50%",flexShrink:0,
                    background:i<doneModules?"var(--g2)":"var(--bg3)",
                    border:`2px solid ${i<doneModules?"var(--g2)":i===doneModules?"var(--a1)":"var(--br2)"}`,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:10,color:i<doneModules?"#fff":"var(--t3)"}}>
                    {i<doneModules?"✓":i+1}
                  </div>
                  <span style={{fontSize:11,color:i<doneModules?"var(--t2)":i===doneModules?"var(--t1)":"var(--t3)"}}>
                    Modul {i+1}
                    {i===doneModules&&<span style={{color:"var(--a1)"}}> ← Saat ini</span>}
                  </span>
                </div>
              );
            })}
            <button className="bt bt-a" style={{width:"100%",marginTop:14}}>
              {MY_LEARNING.find(l=>l.courseId===course.id)?"▶ Lanjutkan":"Mulai Belajar"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MODUL ESS (Employee Self Service)
═══════════════════════════════════════════════════════════ */
function ModulESS(){
  const [activeMenu,setActiveMenu] = useState(null);
  const [profileEdit,setProfileEdit] = useState(false);

  const SLIP_DATA = [
    {bulan:"April 2026",gross:"Rp 21.674.277",nett:"Rp 19.137.996",status:"released"},
    {bulan:"Maret 2026",gross:"Rp 21.674.277",nett:"Rp 19.137.996",status:"released"},
    {bulan:"Februari 2026",gross:"Rp 20.900.000",nett:"Rp 18.500.000",status:"released"},
  ];

  return (
    <div style={{display:"flex",height:"100%",overflow:"hidden"}}>
      {/* Left: menu grid */}
      <div style={{width:280,borderRight:"1px solid var(--br)",display:"flex",flexDirection:"column",overflow:"hidden",flexShrink:0}}>
        {/* Employee card */}
        <div style={{padding:"14px 14px 12px",borderBottom:"1px solid var(--br)",background:"var(--bg2)"}}>
          <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:10}}>
            <Av idx={0} ini="RF" size={44}/>
            <div>
              <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:16,fontWeight:700}}>Rizky Firmansyah</div>
              <div style={{fontSize:11,color:"var(--t2)"}}>Senior Backend Engineer · Engineering</div>
              <div style={{display:"flex",gap:6,marginTop:4}}>
                <span className="bx tag-y">PKWT</span>
                <span className="mo" style={{fontSize:10,color:"var(--t3)"}}>EMP-001</span>
              </div>
            </div>
          </div>
          {/* Quick stats */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(70px, 1fr))",gap:6}}>
            {[
              {l:"Saldo Cuti",v:"7 hari",c:"var(--g1)"},
              {l:"Masa Kerja",v:"4 thn",c:"var(--a1)"},
              {l:"PKWT",v:"42/60 bln",c:"var(--r1)"},
            ].map((s,i)=>(
              <div key={i} style={{padding:"6px 8px",background:"var(--bg3)",borderRadius:7,textAlign:"center"}}>
                <div className="mo" style={{fontSize:12,fontWeight:700,color:s.c}}>{s.v}</div>
                <div style={{fontSize:9,color:"var(--t3)",marginTop:1}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Menu grid */}
        <div className="scroll" style={{flex:1,padding:12}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(110px, 1fr))",gap:8}}>
            {ESS_MENU.map((item,i)=>(
              <div key={item.id} onClick={()=>setActiveMenu(activeMenu===item.id?null:item.id)}
                className="c fu" style={{padding:"12px 10px",cursor:"pointer",textAlign:"center",
                  animationDelay:`${i*50}ms`,
                  borderColor:activeMenu===item.id?"rgba(0,200,255,.5)":"var(--br)",
                  background:activeMenu===item.id?"rgba(0,200,255,.08)":""}}>
                <div style={{fontSize:22,marginBottom:6}}>{item.icon}</div>
                <div style={{fontSize:11,fontWeight:700,marginBottom:3}}>{item.label}</div>
                <div style={{fontSize:9,color:"var(--t3)",lineHeight:1.3}}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: content */}
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        {activeMenu==="slip"&&(
          <div className="scroll" style={{flex:1,padding:16,overflowY:"auto"}}>
            <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:20,fontWeight:700,marginBottom:14}}>
              💰 Slip Gaji
            </div>
            {SLIP_DATA.map((s,i)=>(
              <div key={i} className="c fu c-a" style={{padding:14,marginBottom:10,animationDelay:`${i*60}ms`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                  <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:16,fontWeight:700}}>{s.bulan}</div>
                  <span className="bx tag-g">✓ {s.status}</span>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
                  {[{l:"Gross",v:s.gross,c:"var(--t1)"},{l:"Nett Diterima",v:s.nett,c:"var(--g1)"}].map((r,ri)=>(
                    <div key={ri} style={{padding:10,background:"var(--bg3)",borderRadius:8}}>
                      <div style={{fontSize:10,color:"var(--t3)",marginBottom:3}}>{r.l}</div>
                      <div className="mo" style={{fontSize:13,fontWeight:700,color:r.c}}>{r.v}</div>
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:8}}>
                  <button className="bt bt-a bt-sm">⬇ Unduh PDF</button>
                  <button className="bt bt-g2 bt-sm">👁 Lihat Detail</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeMenu==="profil"&&(
          <div className="scroll" style={{flex:1,padding:16,overflowY:"auto"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:20,fontWeight:700}}>👤 Update Profil</div>
              <button className="bt bt-a bt-sm" onClick={()=>setProfileEdit(!profileEdit)}>
                {profileEdit?"Simpan ✓":"✏️ Edit"}
              </button>
            </div>
            <div className="c" style={{padding:16}}>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:12}}>
                {[
                  {l:"Nama Lengkap",v:"Rizky Firmansyah"},
                  {l:"No. Telepon",v:"081234567890"},
                  {l:"Alamat",v:"Jl. Sudirman No.45, Jakarta Pusat"},
                  {l:"Kontak Darurat",v:"Sari Dewi / 081299887766"},
                  {l:"Bank",v:"BCA — 1234567890"},
                  {l:"NPWP",v:"12.345.678.9-001.000"},
                ].map((r,i)=>(
                  <div key={i}>
                    <div style={{fontSize:11,color:"var(--t2)",marginBottom:5}}>{r.l}</div>
                    {profileEdit
                      ?<input className="inp" defaultValue={r.v}/>
                      :<div style={{fontSize:13,color:"var(--t1)",padding:"9px 0"}}>{r.v}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeMenu==="bpjs"&&(
          <div className="scroll" style={{flex:1,padding:16,overflowY:"auto"}}>
            <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:20,fontWeight:700,marginBottom:14}}>
              🛡️ Info BPJS
            </div>
            {[
              {title:"BPJS Kesehatan",no:"0001234567890",kelas:"Kelas 1",status:"Aktif",c:"var(--g1)"},
              {title:"BPJS Ketenagakerjaan",no:"JKT12345678",kelas:"—",status:"Aktif",c:"var(--a1)"},
            ].map((b,i)=>(
              <div key={i} className="c c-g fu" style={{padding:14,marginBottom:10,animationDelay:`${i*80}ms`}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                  <span style={{fontWeight:700,fontSize:14}}>{b.title}</span>
                  <span className="bx tag-g">● {b.status}</span>
                </div>
                {[{l:"No. Peserta",v:b.no},{l:"Kelas",v:b.kelas}].map((r,ri)=>(
                  <div key={ri} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",
                    borderBottom:ri<1?"1px solid var(--br)":"none"}}>
                    <span style={{fontSize:11,color:"var(--t2)"}}>{r.l}</span>
                    <span className="mo" style={{fontSize:11,color:b.c}}>{r.v}</span>
                  </div>
                ))}
                <button className="bt bt-gn" style={{width:"100%",marginTop:10,padding:"8px"}}>
                  📄 Unduh Kartu Digital
                </button>
              </div>
            ))}
          </div>
        )}

        {activeMenu==="cuti"&&(
          <div className="scroll" style={{flex:1,padding:16,overflowY:"auto"}}>
            <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:20,fontWeight:700,marginBottom:14}}>🏖️ Ajukan Cuti</div>
            <div className="c c-g" style={{padding:16,marginBottom:12}}>
              <div style={{fontWeight:700,fontSize:13,marginBottom:12,color:"var(--g1)"}}>Form Pengajuan Cuti</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:10,marginBottom:10}}>
                <div>
                  <div style={{fontSize:11,color:"var(--t2)",marginBottom:5}}>Jenis Cuti</div>
                  <select className="inp">
                    <option>Cuti Tahunan (saldo: 7 hari)</option>
                    <option>Cuti Sakit</option>
                    <option>Cuti Melahirkan</option>
                    <option>Cuti Penting</option>
                  </select>
                </div>
                <div>
                  <div style={{fontSize:11,color:"var(--t2)",marginBottom:5}}>Durasi</div>
                  <select className="inp">
                    {[1,2,3,4,5].map(n=><option key={n}>{n} Hari</option>)}
                  </select>
                </div>
                <div>
                  <div style={{fontSize:11,color:"var(--t2)",marginBottom:5}}>Tanggal Mulai</div>
                  <input className="inp" type="date" defaultValue="2026-04-20"/>
                </div>
                <div>
                  <div style={{fontSize:11,color:"var(--t2)",marginBottom:5}}>Tanggal Selesai</div>
                  <input className="inp" type="date" defaultValue="2026-04-21"/>
                </div>
              </div>
              <div style={{marginBottom:12}}>
                <div style={{fontSize:11,color:"var(--t2)",marginBottom:5}}>Keterangan</div>
                <textarea className="inp" rows={3} placeholder="Keperluan cuti..." style={{resize:"vertical"}}/>
              </div>
              <button className="bt bt-a" style={{padding:"10px 20px"}}>Ajukan Cuti →</button>
            </div>
            <div style={{fontWeight:700,fontSize:13,marginBottom:8}}>Riwayat Pengajuan</div>
            {[
              {tipe:"Cuti Tahunan",tgl:"1–3 Apr 2026",durasi:"3 hari",status:"Disetujui"},
              {tipe:"Cuti Sakit",  tgl:"15 Mar 2026",durasi:"1 hari",status:"Disetujui"},
            ].map((r,i)=>(
              <div key={i} className="c fu" style={{padding:"10px 14px",marginBottom:8,
                display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{fontWeight:600,fontSize:12}}>{r.tipe}</div>
                  <div style={{fontSize:11,color:"var(--t2)"}}>{r.tgl} · {r.durasi}</div>
                </div>
                <span className="bx tag-g">{r.status}</span>
              </div>
            ))}
          </div>
        )}

        {activeMenu==="lembur"&&(
          <div className="scroll" style={{flex:1,padding:16,overflowY:"auto"}}>
            <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:20,fontWeight:700,marginBottom:14}}>🌙 Klaim Lembur</div>
            <div className="c c-a" style={{padding:16,marginBottom:12}}>
              <div style={{fontWeight:700,fontSize:13,marginBottom:10,color:"var(--a1)"}}>Form Klaim Lembur</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:10,marginBottom:10}}>
                <div>
                  <div style={{fontSize:11,color:"var(--t2)",marginBottom:5}}>Tanggal Lembur</div>
                  <input className="inp" type="date" defaultValue="2026-04-13"/>
                </div>
                <div>
                  <div style={{fontSize:11,color:"var(--t2)",marginBottom:5}}>Durasi (jam)</div>
                  <input className="inp" type="number" defaultValue="2" min="1" max="4"/>
                </div>
              </div>
              <div style={{padding:10,borderRadius:8,background:"rgba(0,200,255,.08)",
                border:"1px solid rgba(0,200,255,.2)",marginBottom:12,fontSize:11,color:"var(--a1)"}}>
                ⚖️ UU 6/2023: Maks 4 jam/hari · 18 jam/minggu. Tarif: jam 1=1.5×, jam 2-3=2×, jam 4+=3×
              </div>
              <button className="bt bt-a" style={{padding:"10px 20px"}}>Ajukan Klaim →</button>
            </div>
            {[
              {tgl:"11 Apr 2026",jam:2,bayar:"Rp 374.277",status:"Diproses"},
              {tgl:"5 Apr 2026", jam:3,bayar:"Rp 534.682",status:"Dibayar"},
            ].map((r,i)=>(
              <div key={i} className="c fu" style={{padding:"10px 14px",marginBottom:8,
                display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{fontWeight:600,fontSize:12}}>{r.tgl} — {r.jam} jam</div>
                  <div className="mo" style={{fontSize:11,color:"var(--g1)"}}>{r.bayar}</div>
                </div>
                <span className={`bx ${r.status==="Dibayar"?"tag-g":"tag-y"}`}>{r.status}</span>
              </div>
            ))}
          </div>
        )}

        {activeMenu==="thr"&&(
          <div className="scroll" style={{flex:1,padding:16,overflowY:"auto"}}>
            <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:20,fontWeight:700,marginBottom:14}}>🎁 Info THR</div>
            <div className="c c-g" style={{padding:16,marginBottom:12}}>
              <div style={{fontWeight:700,fontSize:13,color:"var(--g1)",marginBottom:10}}>Estimasi THR Lebaran 2026</div>
              {[
                {l:"Masa Kerja",v:"4 tahun 1 bulan"},
                {l:"Multiplier",v:"1× (penuh)"},
                {l:"Gaji Pokok",v:"Rp 18.500.000"},
                {l:"THR Bruto",v:"Rp 18.500.000",bold:true},
                {l:"PPh 21 THR",v:"- Rp 1.080.000"},
                {l:"THR Nett",v:"Rp 17.420.000",bold:true,green:true},
              ].map((r,i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",
                  padding:"7px 0",borderBottom:i<5?"1px solid var(--br)":"none"}}>
                  <span style={{fontSize:11,color:r.bold?"var(--t1)":"var(--t2)",fontWeight:r.bold?700:400}}>{r.l}</span>
                  <span className="mo" style={{fontSize:r.bold?14:11,fontWeight:r.bold?700:500,
                    color:r.green?"var(--g1)":r.bold?"var(--t1)":"var(--t2)"}}>{r.v}</span>
                </div>
              ))}
            </div>
            <div className="c c-y" style={{padding:12}}>
              <div style={{fontSize:11,color:"var(--y1)",fontWeight:700,marginBottom:4}}>⚖️ Permenaker No. 6/2016 · PP 44/2015 (BPJS)</div>
              <div style={{fontSize:11,color:"var(--t2)"}}>
                THR wajib dibayar H-7 sebelum Hari Raya. Masa kerja ≥12 bulan = 1× gaji pokok.
                Status pembayaran: <span style={{color:"var(--g1)",fontWeight:700}}>✓ Sudah Dibayar (24 Mar 2026)</span>
              </div>
            </div>
          </div>
        )}

        {activeMenu==="payslip"&&(
          <div className="scroll" style={{flex:1,padding:16,overflowY:"auto"}}>
            <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:20,fontWeight:700,marginBottom:14}}>📊 Riwayat Gaji</div>
            <div className="th" style={{gridTemplateColumns:"1fr 1fr 1fr 80px",borderRadius:"8px 8px 0 0"}}>
              <span>Periode</span><span>Gross</span><span>Nett</span><span>Unduh</span>
            </div>
            <div className="c" style={{borderRadius:"0 0 8px 8px"}}>
              {["April 2026","Maret 2026","Februari 2026","Januari 2026","Desember 2025","November 2025"].map((bln,i)=>(
                <div key={i} className="tr fu" style={{gridTemplateColumns:"1fr 1fr 1fr 80px",
                  animationDelay:`${i*40}ms`}}>
                  <span style={{fontWeight:600,fontSize:12}}>{bln}</span>
                  <span className="mo" style={{fontSize:11}}>Rp 21.674.277</span>
                  <span className="mo" style={{fontSize:11,color:"var(--g1)",fontWeight:700}}>Rp 19.137.996</span>
                  <button className="bt bt-g2 bt-sm">⬇ PDF</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeMenu==="dokumen"&&(
          <div className="scroll" style={{flex:1,padding:16,overflowY:"auto"}}>
            <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:20,fontWeight:700,marginBottom:14}}>📁 Dokumen Saya</div>
            {[
              {icon:"📄",nama:"Kontrak Kerja PKWT 2024–2026",tgl:"1 Jan 2024",tipe:"Kontrak"},
              {icon:"🏆",nama:"Sertifikat K3 Umum",tgl:"10 Mar 2026",tipe:"Sertifikasi"},
              {icon:"🏆",nama:"Sertifikat Anti-Gratifikasi",tgl:"8 Apr 2026",tipe:"Sertifikasi"},
              {icon:"📋",nama:"Penilaian Kinerja Q1 2026",tgl:"31 Mar 2026",tipe:"KPI"},
              {icon:"💳",nama:"Kartu BPJS Kesehatan Digital",tgl:"1 Jan 2025",tipe:"BPJS"},
            ].map((d,i)=>(
              <div key={i} className="c fu" style={{padding:"12px 14px",marginBottom:8,
                display:"flex",gap:10,alignItems:"center",animationDelay:`${i*60}ms`}}>
                <span style={{fontSize:24,flexShrink:0}}>{d.icon}</span>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600,fontSize:12}}>{d.nama}</div>
                  <div style={{fontSize:10,color:"var(--t3)"}}>{d.tgl} · {d.tipe}</div>
                </div>
                <button className="bt bt-g2 bt-sm">⬇ Unduh</button>
              </div>
            ))}
          </div>
        )}

        {!activeMenu&&(
          <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",
            flexDirection:"column",gap:10,color:"var(--t3)"}}>
            <div style={{fontSize:48,opacity:.15}}>👤</div>
            <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:18}}>Pilih menu untuk melanjutkan</div>
            <div className="mo" style={{fontSize:11}}>Employee Self Service — HRKu</div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MODUL REGULATION ENGINE
═══════════════════════════════════════════════════════════ */
function ModulRegulation(){
  const [sel,setSel] = useState("R001");
  const [tab,setTab] = useState("detail");
  const reg = REGS.find(r=>r.id===sel);

  const impakColor = {
    "Sangat Tinggi":"var(--r3)","Tinggi":"var(--p3)",
    "Sedang":"var(--y3)","Rendah":"var(--g3)",
  };
  const statusColor = {aktif:"var(--g3)",watch:"var(--y3)",deprecated:"var(--t3)"};

  return (
    <div style={{display:"flex",height:"100%",overflow:"hidden"}}>
      {/* Left */}
      <div style={{width:260,borderRight:"1px solid var(--br)",display:"flex",flexDirection:"column",overflow:"hidden",flexShrink:0}}>
        <div style={{padding:"10px 12px",borderBottom:"1px solid var(--br)"}}>
          <div style={{fontWeight:700,fontSize:13,marginBottom:4}}>Regulation Engine</div>
          <div className="mo" style={{fontSize:10,color:"var(--t3)"}}>
            Monitoring & parameter update otomatis
          </div>
        </div>
        <div className="scroll" style={{flex:1}}>
          {REGS.map((r,i)=>(
            <div key={r.id} onClick={()=>setSel(r.id)}
              style={{padding:"11px 12px",borderBottom:"1px solid var(--br)",cursor:"pointer",
                background:sel===r.id?"rgba(0,200,255,.08)":"",
                borderLeft:sel===r.id?"3px solid var(--a1)":"3px solid transparent"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
                <div style={{fontSize:12,fontWeight:700,flex:1}}>{r.nama}</div>
                {r.status==="watch"&&(
                  <div style={{width:8,height:8,borderRadius:"50%",background:"var(--y1)",
                    flexShrink:0,animation:"pulseGlow 1.5s infinite",marginLeft:6,marginTop:2}}/>
                )}
              </div>
              <div style={{fontSize:10,color:"var(--t2)",marginBottom:6}}>{r.topik}</div>
              <div style={{display:"flex",gap:5}}>
                <span className="bx" style={{fontSize:9,
                  color:statusColor[r.status],background:`${statusColor[r.status]}18`,
                  border:`1px solid ${statusColor[r.status]}40`}}>
                  {r.status.toUpperCase()}
                </span>
                <span className="bx" style={{fontSize:9,
                  color:impakColor[r.impak]||"var(--t3)",
                  background:`${impakColor[r.impak]||"var(--t3)"}18`,
                  border:`1px solid ${impakColor[r.impak]||"var(--t3)"}40`}}>
                  {r.impak}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right */}
      {reg&&(
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          <div style={{padding:"12px 18px",borderBottom:"1px solid var(--br)",background:"var(--bg2)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div>
                <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:20,fontWeight:700}}>{reg.nama}</div>
                <div style={{fontSize:12,color:"var(--t2)",marginTop:2}}>{reg.topik}</div>
                <div style={{display:"flex",gap:6,marginTop:6}}>
                  <span className="bx" style={{color:statusColor[reg.status],background:`${statusColor[reg.status]}18`,
                    border:`1px solid ${statusColor[reg.status]}40`}}>{reg.status.toUpperCase()}</span>
                  <span className="bx" style={{color:impakColor[reg.impak]||"var(--t3)",
                    background:`${impakColor[reg.impak]||"var(--t3)"}18`,
                    border:`1px solid ${impakColor[reg.impak]||"var(--t3)"}40`}}>Impak: {reg.impak}</span>
                  <span className="mo" style={{fontSize:10,color:"var(--t3)"}}>Efektif: {reg.tglEfektif}</span>
                </div>
              </div>
              {reg.status==="watch"&&(
                <div style={{padding:"8px 12px",background:"rgba(255,214,0,.1)",
                  border:"1px solid rgba(255,214,0,.3)",borderRadius:8,maxWidth:220}}>
                  <div style={{fontSize:11,color:"var(--y1)",fontWeight:700,marginBottom:4}}>⚠ MONITORING AKTIF</div>
                  <div style={{fontSize:10,color:"var(--t2)"}}>
                    UU baru mandat MK 168 — dalam legislasi. Sistem akan update otomatis saat berlaku.
                  </div>
                </div>
              )}
            </div>
          </div>

          <div style={{display:"flex",gap:6,padding:"10px 18px",borderBottom:"1px solid var(--br)"}}>
            {[{id:"detail",l:"📋 Detail"},{id:"params",l:"⚙️ Parameter"},{id:"changelog",l:"📝 Changelog"},{id:"dampak",l:"🎯 Dampak Modul"}].map(t=>(
              <button key={t.id} className={`tab ${tab===t.id?"on":""}`}
                onClick={()=>setTab(t.id)}>{t.l}</button>
            ))}
          </div>

          <div className="scroll" style={{flex:1,padding:"14px 18px",overflowY:"auto"}}>
            {tab==="detail"&&(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:14}}>
                <div className="c c-a" style={{padding:14}}>
                  <div style={{fontWeight:700,fontSize:13,color:"var(--a1)",marginBottom:12}}>Info Regulasi</div>
                  {[
                    {l:"Nama Lengkap",v:reg.nama},
                    {l:"Topik",v:reg.topik},
                    {l:"Status",v:reg.status},
                    {l:"Tanggal Efektif",v:reg.tglEfektif},
                    {l:"Level Impak",v:reg.impak},
                    {l:"Modul Terdampak",v:`${reg.modules.length} modul`},
                  ].map((r,i)=>(
                    <div key={i} style={{display:"flex",justifyContent:"space-between",
                      padding:"7px 0",borderBottom:i<5?"1px solid var(--br)":"none"}}>
                      <span style={{fontSize:11,color:"var(--t2)"}}>{r.l}</span>
                      <span style={{fontSize:11,color:"var(--t1)",fontWeight:600}}>{r.v}</span>
                    </div>
                  ))}
                </div>
                <div className="c" style={{padding:14}}>
                  <div style={{fontWeight:700,fontSize:13,marginBottom:10}}>Modul Terdampak</div>
                  {reg.modules.map((m,i)=>(
                    <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
                      <span className="bx tag-a" style={{fontSize:10}}>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab==="params"&&(
              <div className="c c-g" style={{padding:14}}>
                <div style={{fontWeight:700,fontSize:13,color:"var(--g1)",marginBottom:12}}>
                  ⚙️ Parameter Engine — {reg.nama}
                </div>
                {Object.keys(reg.params).length===0?(
                  <div style={{padding:20,textAlign:"center",color:"var(--t3)"}}>
                    Parameter akan diisi setelah regulasi efektif
                  </div>
                ):(
                  Object.entries(reg.params).map(([k,v],i)=>(
                    <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                      padding:"10px 12px",marginBottom:8,borderRadius:8,
                      background:"var(--bg3)",border:"1px solid var(--br2)"}}>
                      <div>
                        <div className="mo" style={{fontSize:11,color:"var(--g1)",fontWeight:700}}>{k}</div>
                        <div style={{fontSize:10,color:"var(--t3)",marginTop:2}}>Regulation parameter</div>
                      </div>
                      <div style={{display:"flex",gap:8,alignItems:"center"}}>
                        <span className="mo" style={{fontSize:12,color:"var(--t1)",fontWeight:700}}>
                          {typeof v === "number" ? v.toLocaleString("id-ID") : String(v)}
                        </span>
                        <button className="bt bt-g2 bt-sm">✏️</button>
                      </div>
                    </div>
                  ))
                )}
                <div style={{marginTop:10,padding:10,borderRadius:8,
                  background:"rgba(0,214,143,.08)",border:"1px solid rgba(0,214,143,.2)"}}>
                  <div style={{fontSize:10,color:"var(--g1)"}}>
                    ✓ Regulation Engine akan otomatis update seluruh kalkulasi sistem saat parameter diubah.
                    Tidak perlu hardcode di setiap modul.
                  </div>
                </div>
              </div>
            )}

            {tab==="changelog"&&(
              <div>
                {reg.changelog.map((c,i)=>(
                  <div key={i} style={{display:"flex",gap:12,marginBottom:i<reg.changelog.length-1?12:0}}>
                    <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:24,flexShrink:0}}>
                      <div style={{width:22,height:22,borderRadius:"50%",
                        background:"var(--a1)",display:"flex",alignItems:"center",
                        justifyContent:"center",fontSize:10,color:"#000",fontWeight:700}}>✓</div>
                      {i<reg.changelog.length-1&&<div style={{width:2,flex:1,background:"var(--br2)",margin:"3px 0"}}/>}
                    </div>
                    <div className="c" style={{flex:1,padding:"10px 12px",marginBottom:0}}>
                      <div className="mo" style={{fontSize:11,color:"var(--a1)",marginBottom:4}}>{c.tgl}</div>
                      <div style={{fontSize:12,color:"var(--t1)"}}>{c.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab==="dampak"&&(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:10}}>
                {reg.modules.map((m,i)=>(
                  <div key={i} className="c fu c-a" style={{padding:14,textAlign:"center",
                    animationDelay:`${i*60}ms`}}>
                    <div style={{fontSize:24,marginBottom:8}}>
                      {m.includes("Payroll")?"💰":m.includes("PKWT")?"📋":m.includes("PHK")?"⚖️":
                       m.includes("Upah")?"💵":m.includes("Outsourc")?"🤝":"📊"}
                    </div>
                    <div style={{fontWeight:700,fontSize:12,color:"var(--a1)"}}>{m}</div>
                    <div style={{fontSize:10,color:"var(--t3)",marginTop:4}}>Terdampak regulasi ini</div>
                    <span className="bx tag-r" style={{marginTop:8,display:"inline-flex",fontSize:9}}>
                      Update diperlukan
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MODUL API & INTEGRASI ERP
═══════════════════════════════════════════════════════════ */
function ModulAPI(){
  const [tab,setTab] = useState("integrations");
  const [sel,setSel] = useState("SAP");
  const integ = ERP_INTEGRATIONS.find(i=>i.id===sel);

  return (
    <div style={{display:"flex",height:"100%",overflow:"hidden"}}>
      {/* Left */}
      <div style={{width:240,borderRight:"1px solid var(--br)",display:"flex",flexDirection:"column",overflow:"hidden",flexShrink:0}}>
        <div style={{padding:"10px 12px",borderBottom:"1px solid var(--br)"}}>
          <div style={{fontWeight:700,fontSize:13,marginBottom:2}}>Integrasi ERP & API</div>
          <div className="mo" style={{fontSize:9,color:"var(--t3)"}}>REST API v1 · Webhook</div>
        </div>
        <div className="scroll" style={{flex:1}}>
          {ERP_INTEGRATIONS.map((i,idx)=>(
            <div key={i.id} onClick={()=>setSel(i.id)}
              style={{padding:"10px 12px",borderBottom:"1px solid var(--br)",cursor:"pointer",
                background:sel===i.id?"rgba(0,200,255,.08)":"",
                borderLeft:sel===i.id?"3px solid var(--a1)":"3px solid transparent"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontWeight:700,fontSize:12}}>{i.nama}</span>
                <span style={{width:8,height:8,borderRadius:"50%",
                  background:i.status==="connected"?"var(--g1)":i.status==="pending"?"var(--y1)":"var(--r1)",
                  flexShrink:0,display:"inline-block",marginTop:2}}/>
              </div>
              <div style={{fontSize:10,color:"var(--t2)",marginBottom:4}}>{i.vendor}</div>
              {i.status==="connected"&&(
                <div style={{display:"flex",gap:6,alignItems:"center"}}>
                  <span className="bx tag-g" style={{fontSize:9}}>● Live</span>
                  <span className="mo" style={{fontSize:9,color:"var(--t3)"}}>{i.latency}</span>
                </div>
              )}
              {i.status==="pending"&&<span className="bx tag-y" style={{fontSize:9}}>⏳ Setup</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Right */}
      {integ&&(
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          <div style={{padding:"12px 18px",borderBottom:"1px solid var(--br)",
            display:"flex",gap:12,alignItems:"center",background:"var(--bg2)"}}>
            <div style={{flex:1}}>
              <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:18,fontWeight:700}}>{integ.nama}</div>
              <div style={{fontSize:12,color:"var(--t2)"}}>{integ.vendor} · Format: {integ.format}</div>
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:22,fontWeight:800,
                  color:integ.health>90?"var(--g1)":integ.health>70?"var(--y1)":"var(--r1)"}}>
                  {integ.health}%
                </div>
                <div style={{fontSize:10,color:"var(--t3)"}}>health</div>
              </div>
              {integ.status==="connected"
                ?<span className="bx tag-g" style={{padding:"5px 12px",fontSize:11}}>● Connected</span>
                :<button className="bt bt-a bt-sm">🔌 Connect</button>}
            </div>
          </div>

          <div style={{display:"flex",gap:6,padding:"10px 18px",borderBottom:"1px solid var(--br)"}}>
            {[{id:"integrations",l:"🔌 Konfigurasi"},{id:"logs",l:"📋 API Logs"},{id:"docs",l:"📖 Dokumentasi"}].map(t=>(
              <button key={t.id} className={`tab ${tab===t.id?"on":""}`}
                onClick={()=>setTab(t.id)}>{t.l}</button>
            ))}
          </div>

          <div className="scroll" style={{flex:1,padding:"14px 18px",overflowY:"auto"}}>
            {tab==="integrations"&&(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",gap:14}}>
                <div className="c c-a" style={{padding:14}}>
                  <div style={{fontWeight:700,fontSize:13,color:"var(--a1)",marginBottom:12}}>Info Koneksi</div>
                  {[
                    {l:"Status",v:integ.status.toUpperCase()},
                    {l:"Format",v:integ.format},
                    {l:"Latency",v:integ.latency},
                    {l:"Last Sync",v:integ.lastSync},
                    {l:"Health Score",v:`${integ.health}%`},
                  ].map((r,i)=>(
                    <div key={i} style={{display:"flex",justifyContent:"space-between",
                      padding:"7px 0",borderBottom:i<4?"1px solid var(--br)":"none"}}>
                      <span style={{fontSize:11,color:"var(--t2)"}}>{r.l}</span>
                      <span className="mo" style={{fontSize:11,color:"var(--t1)",fontWeight:600}}>{r.v}</span>
                    </div>
                  ))}
                </div>
                <div className="c" style={{padding:14}}>
                  <div style={{fontWeight:700,fontSize:13,marginBottom:10}}>Endpoints Aktif</div>
                  {integ.endpoints.map((ep,i)=>(
                    <div key={i} style={{display:"flex",gap:8,padding:"8px 10px",marginBottom:6,
                      borderRadius:8,background:"var(--bg3)",border:"1px solid var(--br2)"}}>
                      <span className="bx tag-g" style={{fontSize:9,flexShrink:0}}>GET</span>
                      <span className="mo" style={{fontSize:11,color:"var(--t1)"}}>{ep}</span>
                    </div>
                  ))}
                  {integ.status==="connected"&&(
                    <button className="bt bt-a" style={{width:"100%",marginTop:8,padding:"8px"}}>
                      🔄 Sync Sekarang
                    </button>
                  )}
                </div>
              </div>
            )}

            {tab==="logs"&&(
              <div>
                <div className="th" style={{gridTemplateColumns:"80px 50px 2fr 60px 70px 100px",
                  borderRadius:"8px 8px 0 0"}}>
                  <span>Waktu</span><span>Method</span><span>Endpoint</span>
                  <span>Status</span><span>Latency</span><span>Source</span>
                </div>
                <div className="c" style={{borderRadius:"0 0 8px 8px"}}>
                  {API_LOGS.map((log,i)=>(
                    <div key={i} className="tr fu"
                      style={{gridTemplateColumns:"80px 50px 2fr 60px 70px 100px",
                        animationDelay:`${i*35}ms`}}>
                      <span className="mo" style={{fontSize:10,color:"var(--t3)"}}>{log.time}</span>
                      <span className={`bx ${log.method==="GET"?"tag-a":log.method==="POST"?"tag-g":"tag-p"}`}
                        style={{fontSize:9}}>{log.method}</span>
                      <span className="mo" style={{fontSize:10,overflow:"hidden",textOverflow:"ellipsis",
                        whiteSpace:"nowrap"}}>{log.endpoint}</span>
                      <span className={`bx ${log.status<300?"tag-g":log.status<400?"tag-y":"tag-r"}`}
                        style={{fontSize:10}}>{log.status}</span>
                      <span className="mo" style={{fontSize:10,
                        color:log.ms>1000?"var(--r3)":log.ms>500?"var(--p3)":"var(--g3)"}}>
                        {log.ms}ms
                      </span>
                      <span style={{fontSize:10,color:"var(--t3)"}}>{log.source}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab==="docs"&&(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:12}}>
                {[
                  {title:"Authentication",icon:"🔐",desc:"Bearer Token / API Key. Header: Authorization: Bearer {token}",code:"GET /api/v1/employees\nAuthorization: Bearer eyJhb..."},
                  {title:"Employees",icon:"👥",desc:"CRUD operasi data karyawan.",code:"GET /api/v1/employees\nGET /api/v1/employees/{id}\nPOST /api/v1/employees\nPUT /api/v1/employees/{id}"},
                  {title:"Payroll",icon:"💰",desc:"Sinkronisasi data payroll ke/dari ERP.",code:"GET /api/v1/payroll/{period}\nPOST /api/v1/payroll/sync\nGET /api/v1/payroll/{id}/slip"},
                  {title:"Webhooks",icon:"🔔",desc:"Event-driven notifikasi real-time.",code:"POST your-url.com/webhook\nEvent: payroll.processed\nEvent: employee.terminated\nEvent: pkwt.expiring"},
                ].map((d,i)=>(
                  <div key={i} className="c c-a fu" style={{padding:14,animationDelay:`${i*60}ms`}}>
                    <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8}}>
                      <span style={{fontSize:18}}>{d.icon}</span>
                      <span style={{fontWeight:700,fontSize:13}}>{d.title}</span>
                    </div>
                    <div style={{fontSize:11,color:"var(--t2)",marginBottom:10,lineHeight:1.5}}>{d.desc}</div>
                    <div style={{padding:"10px",background:"var(--bg)",borderRadius:7,
                      border:"1px solid var(--br2)"}}>
                      <pre className="mo" style={{fontSize:10,color:"var(--a1)",lineHeight:1.7,
                        whiteSpace:"pre-wrap"}}>{d.code}</pre>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════════════════ */
const NAVS = [
  {id:"analytics", icon:"📊", label:"HR Analytics AI"},
  {id:"lms",       icon:"🎓", label:"LMS Training"},
  {id:"ess",       icon:"👤", label:"Self Service (ESS)"},
  {id:"regulation",icon:"⚖️", label:"Regulation Engine"},
  {id:"api",       icon:"🔌", label:"API & Integrasi ERP"},
];

const LABELS = {
  analytics:"HR Analytics & AI Insight",
  lms:"Learning Management System",
  ess:"Employee Self Service",
  regulation:"Regulation Engine",
  api:"API & Integrasi ERP",
};

export default function Fase4App(){
  const [nav,setNav] = useState("analytics");
  const now = new Date("2026-04-14");

  return (
    <div style={{display:"flex",height:"100vh",width:"100%",overflow:"hidden",background:"var(--bg)"}}>
      <G/>
      <aside style={{width:220,background:"var(--bg2)",borderRight:"1px solid var(--br)",
        display:"flex",flexDirection:"column",flexShrink:0}}>
        <div style={{padding:"16px 14px 12px",borderBottom:"1px solid var(--br)",
          display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:30,height:30,borderRadius:8,
            background:"linear-gradient(135deg,#00C8FF,#00D68F)",
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:15,fontWeight:800,color:"#000",fontFamily:"'Cabinet Grotesk',sans-serif"}}>H</div>
          <div>
            <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:17,fontWeight:800,lineHeight:1}}>HRKu</div>
            <div className="mo" style={{fontSize:9,color:"var(--t3)",letterSpacing:1.5}}>HRIS · FASE 4</div>
          </div>
        </div>

        <div style={{padding:"7px 14px",background:"rgba(0,200,255,.06)",borderBottom:"1px solid var(--br)"}}>
          <div style={{fontSize:10,color:"var(--a1)",fontWeight:700,marginBottom:1}}>✅ FASE 4 — INTELLIGENCE</div>
          <div className="mo" style={{fontSize:9,color:"var(--t3)"}}>AI · LMS · ESS · RegEngine · API</div>
        </div>

        <nav style={{flex:1,padding:"6px 8px",overflowY:"auto"}}>
          <div className="mo" style={{fontSize:9,color:"var(--t3)",letterSpacing:1,
            textTransform:"uppercase",padding:"4px 8px",marginBottom:2}}>Fase 1–3 ✅</div>
          {["Karyawan","Cuti","PKWT","PHK","Payroll","PPh21","BPJS","THR","ATS","Onboarding","KPI","TKA","OS"].map(l=>(
            <div key={l} className="nav-i" style={{opacity:.25,cursor:"not-allowed",fontSize:11,marginBottom:1,padding:"4px 12px"}}>
              <span style={{fontSize:9}}>✅</span><span>{l}</span>
            </div>
          ))}
          <div style={{height:1,background:"var(--br2)",margin:"6px 4px"}}/>
          <div className="mo" style={{fontSize:9,color:"var(--a1)",letterSpacing:1,
            textTransform:"uppercase",padding:"4px 8px",marginBottom:4}}>Fase 4 — Aktif</div>
          {NAVS.map(item=>(
            <div key={item.id} className={`nav-i ${nav===item.id?"on":""}`}
              onClick={()=>setNav(item.id)} style={{marginBottom:2}}>
              <span style={{fontSize:14,flexShrink:0}}>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </nav>

        <div style={{padding:"10px 12px",borderTop:"1px solid var(--br)",
          display:"flex",gap:8,alignItems:"center"}}>
          <div style={{width:28,height:28,borderRadius:"50%",
            background:"linear-gradient(135deg,#00C8FF,#00D68F)",
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:10,fontWeight:700,color:"#000",flexShrink:0}}>BR</div>
          <div>
            <div style={{fontSize:12,fontWeight:600}}>Budi Raharjo</div>
            <div className="mo" style={{fontSize:9,color:"var(--t3)"}}>HR Manager</div>
          </div>
        </div>
      </aside>

      <main style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minWidth:0}}>
        <div style={{padding:"10px 20px",borderBottom:"1px solid var(--br)",
          display:"flex",alignItems:"center",gap:12,flexShrink:0,flexWrap:"wrap",
          background:"rgba(3,9,18,.92)",backdropFilter:"blur(10px)"}}>
          <div>
            <div style={{fontFamily:"'Cabinet Grotesk',sans-serif",fontSize:18,fontWeight:700}}>
              {LABELS[nav]}
            </div>
            <div className="mo" style={{fontSize:10,color:"var(--t2)"}}>
              {now.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · HRKu HRIS v1.0
            </div>
          </div>
          <div style={{flex:1}}/>
          <div style={{display:"flex",gap:6}}>
            <span className="bx tag-a">🤖 AI Powered</span>
            <span className="bx tag-g">✅ Fase 1–4 Complete</span>
          </div>
          <div style={{padding:"6px 12px",background:"var(--bg3)",borderRadius:9,
            border:"1px solid var(--br2)",display:"flex",gap:8,alignItems:"center"}}>
            <span className="mo" style={{fontSize:10,color:"var(--t3)"}}>14 Modul</span>
            <span style={{color:"var(--br2)"}}>|</span>
            <span style={{fontSize:10,color:"var(--g1)",fontWeight:600}}>Semua Aktif</span>
          </div>
        </div>

        <div style={{flex:1,overflow:"hidden",display:"flex",flexDirection:"column",minWidth:0}}>
          {nav==="analytics"  && <ModulAnalytics/>}
          {nav==="lms"        && <ModulLMS/>}
          {nav==="ess"        && <ModulESS/>}
          {nav==="regulation" && <ModulRegulation/>}
          {nav==="api"        && <ModulAPI/>}
        </div>
      </main>
    </div>
  );
}
