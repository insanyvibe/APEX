import { useState, useEffect, useRef } from "react";

// ─── DATASET ────────────────────────────────────────────────────────────────
const COST_CAP_HISTORY = {
  2021: 145.0,
  2022: 140.0,
  2023: 135.0,
  2024: 140.4,
  2025: 140.4,
};

const TEAMS = {
  McLaren: {
    color: "#FF8000",
    accent: "#FFB347",
    engine: "Mercedes",
    base: "Woking, UK",
    drivers2025: ["Lando Norris", "Oscar Piastri"],
    constructorPoints: { 2021: 275, 2022: 159, 2023: 302, 2024: 666, 2025: 666 },
    position: { 2021: 4, 2022: 5, 2023: 4, 2024: 1, 2025: 1 },
    estimatedSpend: { 2021: 120, 2022: 130, 2023: 135, 2024: 140, 2025: 140 },
    prizeMoneyM: 230,
    strengths: ["Aerodynamic efficiency", "Driver lineup depth", "Race strategy"],
    weaknesses: ["Occasional qualifying pace gaps vs Ferrari", "Sprint race consistency"],
    upgradeROI: 0.95,
    category: "Top",
  },
  Ferrari: {
    color: "#DC143C",
    accent: "#FF4444",
    engine: "Ferrari",
    base: "Maranello, Italy",
    drivers2025: ["Charles Leclerc", "Lewis Hamilton"],
    constructorPoints: { 2021: 323.5, 2022: 554, 2023: 406, 2024: 652, 2025: 584 },
    position: { 2021: 3, 2022: 2, 2023: 3, 2024: 2, 2025: 3 },
    estimatedSpend: { 2021: 145, 2022: 140, 2023: 135, 2024: 140, 2025: 140 },
    prizeMoneyM: 248,
    strengths: ["Raw pace on low-downforce tracks", "Engine power", "Driver quality"],
    weaknesses: ["Strategic errors under pressure", "Tyre degradation management"],
    upgradeROI: 0.88,
    category: "Top",
  },
  RedBull: {
    color: "#3671C6",
    accent: "#6EA6FF",
    engine: "Honda RBPT",
    base: "Milton Keynes, UK",
    drivers2025: ["Max Verstappen", "Yuki Tsunoda"],
    constructorPoints: { 2021: 585.5, 2022: 759, 2023: 860, 2024: 589, 2025: 437 },
    position: { 2021: 1, 2022: 1, 2023: 1, 2024: 3, 2025: 4 },
    estimatedSpend: { 2021: 145, 2022: 140, 2023: 135, 2024: 140, 2025: 140 },
    prizeMoneyM: 203,
    strengths: ["Mechanical grip", "Verstappen factor", "Downforce generation"],
    weaknesses: ["2025 car concept regression", "Rear stability issues", "No Perez replacement pace"],
    upgradeROI: 0.75,
    category: "Top",
  },
  Mercedes: {
    color: "#00D2BE",
    accent: "#00FFEB",
    engine: "Mercedes",
    base: "Brackley, UK",
    drivers2025: ["George Russell", "Kimi Antonelli"],
    constructorPoints: { 2021: 613.5, 2022: 515, 2023: 409, 2024: 468, 2025: 512 },
    position: { 2021: 2, 2022: 3, 2023: 2, 2024: 4, 2025: 2 },
    estimatedSpend: { 2021: 145, 2022: 140, 2023: 135, 2024: 140, 2025: 140 },
    prizeMoneyM: 231,
    strengths: ["Engine reliability", "Russell consistency", "High-speed circuits"],
    weaknesses: ["Low-speed corner performance", "Porpoising legacy setup issues"],
    upgradeROI: 0.82,
    category: "Top",
  },
  AstonMartin: {
    color: "#358C75",
    accent: "#4DC4A7",
    engine: "Mercedes",
    base: "Silverstone, UK",
    drivers2025: ["Fernando Alonso", "Lance Stroll"],
    constructorPoints: { 2021: 77, 2022: 55, 2023: 280, 2024: 94, 2025: 89 },
    position: { 2021: 7, 2022: 7, 2023: 5, 2024: 5, 2025: 7 },
    estimatedSpend: { 2021: 90, 2022: 110, 2023: 135, 2024: 130, 2025: 130 },
    prizeMoneyM: 107,
    strengths: ["Alonso experience", "Downforce in slow sectors", "Sponsor backing"],
    weaknesses: ["Stroll pace ceiling", "2024/25 car performance regression", "Tyre warm-up"],
    upgradeROI: 0.70,
    category: "Midfield",
  },
  Williams: {
    color: "#64C4FF",
    accent: "#A0D8FF",
    engine: "Mercedes",
    base: "Grove, UK",
    drivers2025: ["Carlos Sainz", "Alex Albon"],
    constructorPoints: { 2021: 23, 2022: 8, 2023: 28, 2024: 17, 2025: 210 },
    position: { 2021: 8, 2022: 9, 2023: 7, 2024: 9, 2025: 5 },
    estimatedSpend: { 2021: 80, 2022: 85, 2023: 95, 2024: 100, 2025: 115 },
    prizeMoneyM: 130,
    strengths: ["Driver quality (Sainz/Albon)", "Improved infrastructure", "Mercedes power"],
    weaknesses: ["Slower upgrade pace", "Qualifying single-lap pace", "Budget constraints"],
    upgradeROI: 0.85,
    category: "Midfield",
  },
  RacingBulls: {
    color: "#6692FF",
    accent: "#99B8FF",
    engine: "Honda RBPT",
    base: "Faenza, Italy",
    drivers2025: ["Liam Lawson", "Isack Hadjar"],
    constructorPoints: { 2021: 142, 2022: 35, 2023: 62, 2024: 46, 2025: 128 },
    position: { 2021: 6, 2022: 6, 2023: 6, 2024: 6, 2025: 6 },
    estimatedSpend: { 2021: 100, 2022: 100, 2023: 110, 2024: 115, 2025: 120 },
    prizeMoneyM: 119,
    strengths: ["Red Bull technical access", "Young driver potential", "Honda power unit"],
    weaknesses: ["Car pace ceiling", "Inexperienced lineup", "Limited aero development budget"],
    upgradeROI: 0.72,
    category: "Midfield",
  },
  Haas: {
    color: "#B6BABD",
    accent: "#E8EAEC",
    engine: "Ferrari",
    base: "Kannapolis, USA",
    drivers2025: ["Nico Hülkenberg", "Oliver Bearman"],
    constructorPoints: { 2021: 0, 2022: 37, 2023: 12, 2024: 58, 2025: 70 },
    position: { 2021: 9, 2022: 8, 2023: 10, 2024: 7, 2025: 8 },
    estimatedSpend: { 2021: 70, 2022: 80, 2023: 85, 2024: 95, 2025: 100 },
    prizeMoneyM: 96,
    strengths: ["Ferrari engine access", "Hülkenberg consistency", "Lean operation"],
    weaknesses: ["Smallest R&D budget on grid", "Upgrade frequency", "Rear aero instability", "Bearman development curve"],
    upgradeROI: 0.78,
    category: "Backmarker",
  },
  Sauber: {
    color: "#52E252",
    accent: "#88FF88",
    engine: "Ferrari",
    base: "Hinwil, Switzerland",
    drivers2025: ["Nico Hülkenberg", "Gabriel Bortoleto"],
    constructorPoints: { 2021: 13, 2022: 55, 2023: 16, 2024: 4, 2025: 14 },
    position: { 2021: 10, 2022: 6, 2023: 9, 2024: 10, 2025: 9 },
    estimatedSpend: { 2021: 75, 2022: 95, 2023: 90, 2024: 85, 2025: 95 },
    prizeMoneyM: 85,
    strengths: ["Audi transition underway", "Switzerland talent pool", "Ferrari PU for now"],
    weaknesses: ["Pre-transition uncertainty", "Lowest development rate", "Cost of living disadvantage"],
    upgradeROI: 0.60,
    category: "Backmarker",
  },
  Alpine: {
    color: "#FF87BC",
    accent: "#FFB8D9",
    engine: "Renault",
    base: "Enstone, UK",
    drivers2025: ["Pierre Gasly", "Franco Colapinto"],
    constructorPoints: { 2021: 155, 2022: 173, 2023: 120, 2024: 65, 2025: 22 },
    position: { 2021: 5, 2022: 4, 2023: 6, 2024: 6, 2025: 10 },
    estimatedSpend: { 2021: 120, 2022: 130, 2023: 135, 2024: 130, 2025: 125 },
    prizeMoneyM: 74,
    strengths: ["Factory team resources", "In-house engine development"],
    weaknesses: ["Power unit deficit", "Management instability", "Pace regression 2024-25"],
    upgradeROI: 0.55,
    category: "Backmarker",
  },
};

// ─── AI ANALYSIS ENGINE ──────────────────────────────────────────────────────
function analyzeTeam(teamKey) {
  const team = TEAMS[teamKey];
  if (!team) return null;

  const currentCap = COST_CAP_HISTORY[2025];
  const spend = team.estimatedSpend[2025];
  const capUtilization = (spend / currentCap) * 100;

  // Find top team avg points
  const topTeamPoints = Math.max(...Object.values(TEAMS).map(t => t.constructorPoints[2025]));
  const teamPoints2025 = team.constructorPoints[2025];
  const pointsGap = topTeamPoints - teamPoints2025;

  // Performance trend (2023→2025)
  const pts21 = team.constructorPoints[2021];
  const pts23 = team.constructorPoints[2023];
  const pts25 = team.constructorPoints[2025];
  const trend = pts25 > pts23 ? "improving" : pts25 < pts23 ? "declining" : "stable";
  const trendPct = pts23 > 0 ? (((pts25 - pts23) / pts23) * 100).toFixed(1) : 0;

  // Spend gap to compete with top
  const topSpend = 140.4;
  const spendGap = Math.max(0, topSpend - spend);

  // Recommended additional budget (weighted by ROI and points gap)
  const gapFraction = pointsGap / topTeamPoints;
  const recommendedExtra = Math.min(
    spendGap + gapFraction * 30,
    currentCap * 0.3
  ).toFixed(1);

  // Upgrade priority areas
  const upgrades = generateUpgrades(teamKey, team);

  return {
    team,
    currentCap,
    spend,
    capUtilization: capUtilization.toFixed(1),
    capRemaining: (currentCap - spend).toFixed(1),
    topTeamPoints,
    teamPoints2025,
    pointsGap,
    trend,
    trendPct,
    spendGap: spendGap.toFixed(1),
    recommendedExtra,
    upgrades,
    prizeMoneyM: team.prizeMoneyM,
    effectiveBudget: (spend + team.prizeMoneyM).toFixed(0),
  };
}

function generateUpgrades(key, team) {
  const upgrades = {
    McLaren: [
      { area: "Floor / Diffuser", priority: "Medium", costEstM: 8, impactScore: 7, rationale: "Norris/Piastri extract maximum from mechanical grip; floor upgrades sustain championship lead" },
      { area: "Rear Wing Variants", priority: "High", costEstM: 4, impactScore: 8, rationale: "More drag configurations needed for high-speed venue advantage vs Ferrari" },
      { area: "Simulator / CFD Expansion", priority: "Medium", costEstM: 6, impactScore: 6, rationale: "Sustain development rate heading into 2026 regs" },
    ],
    Ferrari: [
      { area: "Suspension Geometry", priority: "High", costEstM: 10, impactScore: 9, rationale: "Leclerc & Hamilton both need better tyre management; rework needed at high-deg circuits" },
      { area: "Strategic Software", priority: "High", costEstM: 5, impactScore: 8, rationale: "Strategy errors cost multiple wins; race intelligence tools are critical" },
      { area: "Sidepod Cooling Efficiency", priority: "Medium", costEstM: 7, impactScore: 7, rationale: "Hamilton brings Mercedes mindset; thermal management alignment needed" },
    ],
    RedBull: [
      { area: "Rear Suspension Concept", priority: "Critical", costEstM: 15, impactScore: 10, rationale: "2025 RB20 rear instability is the core deficit; must fix to reclaim P1 position" },
      { area: "Front Wing Rework", priority: "High", costEstM: 8, impactScore: 8, rationale: "Lose front-end confidence without Perez's setup compromise; optimise for Verstappen" },
      { area: "Wind Tunnel Time Recovery", priority: "High", costEstM: 5, impactScore: 7, rationale: "2022 breach penalty still reverberating; max out remaining allocation" },
    ],
    Mercedes: [
      { area: "Low-Speed Aero Package", priority: "High", costEstM: 9, impactScore: 8, rationale: "Monaco/Hungary deficits persist; Russell needs mechanical grip not just power" },
      { area: "Rookie Integration Program", priority: "Medium", costEstM: 3, impactScore: 6, rationale: "Antonelli's learning curve needs simulator and data infrastructure support" },
      { area: "2026 Power Unit Integration", priority: "Critical", costEstM: 12, impactScore: 10, rationale: "New regs represent Mercedes' strongest path back to dominance; invest now" },
    ],
    AstonMartin: [
      { area: "Aerodynamic Concept Reset", priority: "Critical", costEstM: 18, impactScore: 9, rationale: "Car concept has regressed since 2023 peak; major rethink required" },
      { area: "Driver #2 Development", priority: "High", costEstM: 2, impactScore: 7, rationale: "Stroll pace ceiling limits team-level strategy; invest in coaching infrastructure" },
      { area: "Tyre Warm-Up Systems", priority: "Medium", costEstM: 5, impactScore: 6, rationale: "Alonso consistently struggles in cold conditions; setup tools needed" },
    ],
    Williams: [
      { area: "Aero Upgrade Frequency", priority: "High", costEstM: 12, impactScore: 9, rationale: "Sainz/Albon can extract top-6 results but need consistent car updates" },
      { area: "Data Engineering Infrastructure", priority: "Medium", costEstM: 6, impactScore: 7, rationale: "Vowles-era rebuild needs digital backbone to compete on strategy" },
      { area: "Front Wing Efficiency", priority: "Medium", costEstM: 5, impactScore: 6, rationale: "Single-lap qualifying pace still trails direct rivals" },
    ],
    RacingBulls: [
      { area: "Differentiation from Red Bull", priority: "High", costEstM: 8, impactScore: 8, rationale: "More independent aero direction needed; can't rely on RB hand-me-downs" },
      { area: "Young Driver Data Programs", priority: "Medium", costEstM: 3, impactScore: 6, rationale: "Lawson/Hadjar are raw; structured telemetry coaching accelerates learning" },
      { area: "Mechanical Grip Package", priority: "Medium", costEstM: 7, impactScore: 7, rationale: "Current setup penalises slow corners; improve for street circuits" },
    ],
    Haas: [
      { area: "Full Aerodynamic Overhaul", priority: "Critical", costEstM: 20, impactScore: 10, rationale: "Smallest R&D budget creates compounding gap; must invest or accept backmarker status permanently" },
      { area: "Rear Wing Stability", priority: "High", costEstM: 8, impactScore: 8, rationale: "High-speed instability is Haas's signature weakness; Ferrari customer data access helps here" },
      { area: "Simulator Upgrade", priority: "High", costEstM: 6, impactScore: 7, rationale: "Hülkenberg is experienced but Bearman needs sim time to close the gap" },
      { area: "Wind Tunnel Capacity", priority: "Medium", costEstM: 10, impactScore: 7, rationale: "Current facility limits iteration speed; upgrade enables faster upgrade loop" },
    ],
    Sauber: [
      { area: "Audi Transition Infrastructure", priority: "Critical", costEstM: 25, impactScore: 10, rationale: "2026 Audi PU debut requires massive facility investment now to be ready" },
      { area: "Car Concept Stabilisation", priority: "High", costEstM: 10, impactScore: 7, rationale: "2025 car is uncompetitive; stabilise platform before 2026 regs arrive" },
      { area: "Driver #1 Anchor", priority: "High", costEstM: 3, impactScore: 6, rationale: "Bortoleto is talented but rookie; need experienced benchmark in the other seat" },
    ],
    Alpine: [
      { area: "Power Unit Performance", priority: "Critical", costEstM: 30, impactScore: 10, rationale: "Renault engine is the core deficit; either accelerate PU development or consider customer switch" },
      { area: "Management Stability", priority: "High", costEstM: 2, impactScore: 8, rationale: "Constant leadership changes destroy development continuity; fix the org before the car" },
      { area: "Car Concept Direction", priority: "High", costEstM: 15, impactScore: 7, rationale: "2024-25 regression shows fundamental concept issues; needs reset" },
    ],
  };
  return upgrades[key] || [];
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────
const teamKeys = Object.keys(TEAMS);

const priorityColor = {
  Critical: "#FF3B3B",
  High: "#FF8C00",
  Medium: "#FFD700",
  Low: "#52C252",
};

function TrendBadge({ trend, pct }) {
  const cfg = {
    improving: { bg: "rgba(82,226,82,0.15)", color: "#52E252", symbol: "▲" },
    declining: { bg: "rgba(255,59,59,0.15)", color: "#FF3B3B", symbol: "▼" },
    stable: { bg: "rgba(255,215,0,0.12)", color: "#FFD700", symbol: "●" },
  }[trend];
  return (
    <span style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}40`, padding: "2px 10px", borderRadius: 99, fontSize: 12, fontFamily: "monospace", letterSpacing: 1 }}>
      {cfg.symbol} {Math.abs(pct)}% vs 2023
    </span>
  );
}

function Meter({ value, max = 100, color }) {
  return (
    <div style={{ background: "rgba(255,215,0,0.06)", borderRadius: 4, height: 6, width: "100%", overflow: "hidden" }}>
      <div style={{ width: `${Math.min((value / max) * 100, 100)}%`, height: "100%", background: color, borderRadius: 4, transition: "width 0.8s cubic-bezier(.4,0,.2,1)" }} />
    </div>
  );
}

export default function F1Algorithm() {
  const [selectedTeam, setSelectedTeam] = useState("Haas");
  const [analysis, setAnalysis] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setAiInsight("");
    setTimeout(() => {
      setAnalysis(analyzeTeam(selectedTeam));
      setLoading(false);
    }, 350);
  }, [selectedTeam]);

  const fetchAIInsight = async () => {
    if (!analysis) return;
    setAiLoading(true);
    setAiInsight("");
    try {
      const prompt = `You are an elite F1 technical and strategic analyst. Analyze ${selectedTeam} for 2025 in 3-4 punchy sentences. Focus on: their biggest structural bottleneck right now, what their drivers specifically need from the car, and one bold strategic recommendation for 2026 regulation changes. Current data: ${analysis.teamPoints2025} constructor pts (P${TEAMS[selectedTeam].position[2025]}), estimated spend $${analysis.spend}M of $${analysis.currentCap}M cap, trend ${analysis.trend} ${analysis.trendPct}% vs 2023. Drivers: ${TEAMS[selectedTeam].drivers2025.join(" & ")}. Be direct, technical, no fluff.`;
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.find(b => b.type === "text")?.text || "Analysis unavailable.";
      setAiInsight(text);
    } catch (e) {
      setAiInsight("AI analysis unavailable — check connection.");
    }
    setAiLoading(false);
  };

  const t = analysis?.team;
  const color = t?.color || "#888";

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0800",
      color: "#E4D8A0",
      fontFamily: "'Rajdhani', 'DIN Alternate', 'Barlow', sans-serif",
      padding: "0 0 40px 0",
    }}>
      {/* Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; background: #0A0800; }
        ::-webkit-scrollbar-thumb { background: #6B5200; border-radius: 4px; }
        .team-btn { transition: all 0.2s; border: 1px solid transparent; cursor: pointer; }
        .team-btn:hover { filter: brightness(1.2); border-color: rgba(255,255,255,0.15); }
        .tab-btn { transition: all 0.2s; cursor: pointer; border: none; background: none; }
        .stat-card { transition: transform 0.2s; }
        .stat-card:hover { transform: translateY(-2px); }
        .upgrade-row { transition: background 0.2s; }
        .upgrade-row:hover { background: rgba(255,215,0,0.04) !important; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        @keyframes slideIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        .slide-in { animation: slideIn 0.4s ease forwards; }
        .scan-line {
          position: fixed; top: 0; left: 0; right: 0; bottom: 0; pointer-events: none;
          background: repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,215,0,0.012) 4px);
          z-index: 1000;
        }
      `}</style>
      <div className="scan-line" />

      {/* Header */}
      <div style={{ background: "linear-gradient(180deg, #100C00 0%, #0A0800 100%)", borderBottom: "1px solid #3A2A00", padding: "18px 28px", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ fontSize: 11, fontFamily: "Space Mono", letterSpacing: 4, color: "#FFD700", textTransform: "uppercase" }}>APEX</div>
        <div style={{ width: 1, height: 24, background: "#3A2A00" }} />
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#FFD700" }}>Algorithmic Performance <span style={{ color: "#B8960C", fontWeight: 400 }}>&</span> Expenditure Analyser</div>
        <div style={{ marginLeft: "auto", fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", letterSpacing: 2 }}>2021–2025 DATA</div>
      </div>

      {/* Team Selector */}
      <div style={{ padding: "20px 28px 0", display: "flex", gap: 8, flexWrap: "wrap" }}>
        {teamKeys.map(key => (
          <button key={key} className="team-btn" onClick={() => { setSelectedTeam(key); setActiveTab("overview"); }}
            style={{
              padding: "7px 16px", borderRadius: 4, fontSize: 13, fontWeight: 600, letterSpacing: 1,
              fontFamily: "Rajdhani, sans-serif", textTransform: "uppercase",
              background: selectedTeam === key ? TEAMS[key].color + "22" : "#100C00",
              color: selectedTeam === key ? TEAMS[key].color : "#9A7800",
              border: `1px solid ${selectedTeam === key ? TEAMS[key].color + "66" : "#2A1F00"}`,
            }}>
            {key === "RacingBulls" ? "Racing Bulls" : key === "AstonMartin" ? "Aston Martin" : key}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ padding: "80px 28px", textAlign: "center", fontFamily: "Space Mono", fontSize: 12, color: "#4A3800", animation: "pulse 1.2s infinite", letterSpacing: 3 }}>
          PROCESSING DATA...
        </div>
      ) : analysis && (
        <div className="slide-in" style={{ padding: "20px 28px" }}>
          {/* Team Header Card */}
          <div style={{
            background: `linear-gradient(135deg, ${color}12 0%, #100C00 60%)`,
            border: `1px solid ${color}33`,
            borderRadius: 8, padding: "22px 28px", marginBottom: 20,
            display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap",
          }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontSize: 11, fontFamily: "Space Mono", color: color, letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>
                {t.category} — P{t.position[2025]} 2025
              </div>
              <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: 2, color: "#FFD700", textTransform: "uppercase" }}>
                {selectedTeam === "RacingBulls" ? "Racing Bulls" : selectedTeam === "AstonMartin" ? "Aston Martin" : selectedTeam}
              </div>
              <div style={{ fontSize: 13, color: "#8A6800", marginTop: 4, fontFamily: "Space Mono" }}>
                {t.engine} PU · {t.base}
              </div>
              <div style={{ marginTop: 12, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <TrendBadge trend={analysis.trend} pct={analysis.trendPct} />
                <span style={{ fontFamily: "Space Mono", fontSize: 11, color: "#6B5200" }}>
                  {t.drivers2025.join("  /  ")}
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {[
                { label: "2025 Pts", value: analysis.teamPoints2025, unit: "" },
                { label: "Cap Used", value: `$${analysis.spend}M`, unit: `/ $${analysis.currentCap}M` },
                { label: "Prize $", value: `$${analysis.prizeMoneyM}M`, unit: "2025" },
                { label: "Position", value: `P${t.position[2025]}`, unit: "WCC" },
              ].map(s => (
                <div key={s.label} className="stat-card" style={{
                  background: "#100C00", border: "1px solid #2A1F00", borderRadius: 6,
                  padding: "14px 18px", minWidth: 100, textAlign: "center",
                }}>
                  <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", letterSpacing: 2, marginBottom: 6 }}>{s.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color }}>{s.value}</div>
                  <div style={{ fontSize: 10, color: "#4A3800", fontFamily: "Space Mono" }}>{s.unit}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 2, marginBottom: 16, borderBottom: "1px solid #2A1F00" }}>
            {["overview", "budget", "upgrades", "history", "ai"].map(tab => (
              <button key={tab} className="tab-btn" onClick={() => setActiveTab(tab)}
                style={{
                  padding: "10px 20px", fontSize: 12, fontWeight: 600, letterSpacing: 2,
                  textTransform: "uppercase", fontFamily: "Rajdhani, sans-serif",
                  color: activeTab === tab ? color : "#444",
                  borderBottom: activeTab === tab ? `2px solid ${color}` : "2px solid transparent",
                  marginBottom: -1,
                }}>
                {tab}
              </button>
            ))}
          </div>

          {/* ── OVERVIEW TAB ── */}
          {activeTab === "overview" && (
            <div className="slide-in">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {/* Strengths */}
                <div style={{ background: "#100C00", border: "1px solid #2A1F00", borderRadius: 8, padding: 20 }}>
                  <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#52E252", letterSpacing: 3, marginBottom: 14 }}>◆ STRENGTHS</div>
                  {t.strengths.map((s, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                      <span style={{ color: "#52E252", fontSize: 10, marginTop: 3, flexShrink: 0 }}>▲</span>
                      <span style={{ fontSize: 14, color: "#D4C87A", lineHeight: 1.4 }}>{s}</span>
                    </div>
                  ))}
                </div>
                {/* Weaknesses */}
                <div style={{ background: "#100C00", border: "1px solid #2A1F00", borderRadius: 8, padding: 20 }}>
                  <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#FF3B3B", letterSpacing: 3, marginBottom: 14 }}>◆ WEAKNESSES</div>
                  {t.weaknesses.map((w, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                      <span style={{ color: "#FF3B3B", fontSize: 10, marginTop: 3, flexShrink: 0 }}>▼</span>
                      <span style={{ fontSize: 14, color: "#D4C87A", lineHeight: 1.4 }}>{w}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Points vs Grid */}
              <div style={{ background: "#100C00", border: "1px solid #2A1F00", borderRadius: 8, padding: 20, marginTop: 16 }}>
                <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", letterSpacing: 3, marginBottom: 16 }}>2025 CONSTRUCTORS' POINTS — FULL GRID</div>
                {Object.entries(TEAMS).sort((a, b) => b[1].constructorPoints[2025] - a[1].constructorPoints[2025]).map(([key, team]) => (
                  <div key={key} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 13 }}>
                      <span style={{ color: key === selectedTeam ? team.color : "#777", fontWeight: key === selectedTeam ? 700 : 400 }}>
                        P{team.position[2025]} {key === "RacingBulls" ? "Racing Bulls" : key === "AstonMartin" ? "Aston Martin" : key}
                      </span>
                      <span style={{ fontFamily: "Space Mono", fontSize: 11, color: key === selectedTeam ? team.color : "#444" }}>
                        {team.constructorPoints[2025]} pts
                      </span>
                    </div>
                    <Meter value={team.constructorPoints[2025]} max={700} color={key === selectedTeam ? team.color : "#2A1F00"} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── BUDGET TAB ── */}
          {activeTab === "budget" && (
            <div className="slide-in">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div style={{ background: "#100C00", border: "1px solid #2A1F00", borderRadius: 8, padding: 20 }}>
                  <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", letterSpacing: 3, marginBottom: 16 }}>CAP UTILISATION 2025</div>
                  <div style={{ fontSize: 40, fontWeight: 700, color, marginBottom: 4 }}>{analysis.capUtilization}%</div>
                  <div style={{ fontSize: 12, color: "#8A6800", marginBottom: 16, fontFamily: "Space Mono" }}>
                    ${analysis.spend}M of ${analysis.currentCap}M
                  </div>
                  <Meter value={parseFloat(analysis.capUtilization)} max={100} color={color} />
                  <div style={{ fontSize: 12, color: "#8A6800", marginTop: 10, fontFamily: "Space Mono" }}>
                    ${analysis.capRemaining}M remaining
                  </div>
                </div>

                <div style={{ background: "#100C00", border: "1px solid #2A1F00", borderRadius: 8, padding: 20 }}>
                  <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", letterSpacing: 3, marginBottom: 16 }}>BUDGET GAP ANALYSIS</div>
                  <div style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 12, color: "#9A7800", marginBottom: 4 }}>Additional cap headroom needed</div>
                    <div style={{ fontSize: 28, fontWeight: 700, color: "#FFD700" }}>${analysis.recommendedExtra}M</div>
                  </div>
                  <div style={{ fontSize: 12, color: "#8A6800", lineHeight: 1.6, fontFamily: "Space Mono" }}>
                    To compete with the top team ({Math.round(analysis.pointsGap)} pts gap), {selectedTeam} would benefit from an additional ${analysis.recommendedExtra}M in technical spend — achievable via cap indexation, prize money reinvestment, or concessions for smaller teams.
                  </div>
                </div>
              </div>

              {/* Cost cap history */}
              <div style={{ background: "#100C00", border: "1px solid #2A1F00", borderRadius: 8, padding: 20 }}>
                <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", letterSpacing: 3, marginBottom: 16 }}>ESTIMATED SPEND vs COST CAP (2021–2025)</div>
                <div style={{ display: "flex", gap: 0, alignItems: "flex-end", height: 120 }}>
                  {[2021, 2022, 2023, 2024, 2025].map(yr => {
                    const cap = COST_CAP_HISTORY[yr];
                    const spend = t.estimatedSpend[yr];
                    const maxVal = 160;
                    return (
                      <div key={yr} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "0 4px" }}>
                        <div style={{ fontSize: 9, fontFamily: "Space Mono", color: "#8A6800" }}>${spend}M</div>
                        <div style={{ width: "100%", display: "flex", gap: 3, alignItems: "flex-end", height: 80 }}>
                          <div style={{ flex: 1, background: color + "88", borderRadius: "3px 3px 0 0", height: `${(spend / maxVal) * 100}%`, transition: "height 0.6s ease" }} />
                          <div style={{ flex: 1, background: "#2A1F00", borderRadius: "3px 3px 0 0", height: `${(cap / maxVal) * 100}%` }} />
                        </div>
                        <div style={{ fontSize: 9, fontFamily: "Space Mono", color: "#6B5200" }}>{yr}</div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ display: "flex", gap: 16, marginTop: 12, fontSize: 11, fontFamily: "Space Mono", color: "#6B5200" }}>
                  <span><span style={{ color, marginRight: 6 }}>■</span>Team Spend</span>
                  <span><span style={{ color: "#2A1F00", marginRight: 6, border: "1px solid #333", display: "inline-block", width: 10 }}>■</span>Cost Cap</span>
                </div>
              </div>

              {/* 2026 flag */}
              <div style={{ background: "rgba(255,215,0,0.05)", border: "1px solid rgba(255,215,0,0.2)", borderRadius: 8, padding: 16, marginTop: 16 }}>
                <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#FFD700", letterSpacing: 3, marginBottom: 8 }}>⚡ 2026 REGULATION SHIFT</div>
                <div style={{ fontSize: 14, color: "#D4C87A", lineHeight: 1.6 }}>
                  The FIA has set the 2026 cost cap at <strong style={{ color: "#FFD700" }}>$215M</strong> — a +30.3% jump from 2025. This represents a massive opportunity for teams currently underspending, and a risk of renewed big-team dominance for those who can mobilise resources fastest. Smaller teams have tiered concessions through 2028 to invest in infrastructure.
                </div>
              </div>
            </div>
          )}

          {/* ── UPGRADES TAB ── */}
          {activeTab === "upgrades" && (
            <div className="slide-in">
              <div style={{ background: "#100C00", border: "1px solid #2A1F00", borderRadius: 8, padding: 20, marginBottom: 16 }}>
                <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", letterSpacing: 3, marginBottom: 4 }}>
                  DRIVER CONTEXT: {t.drivers2025.join(" + ")}
                </div>
                <div style={{ fontSize: 13, color: "#9A7800", lineHeight: 1.6 }}>
                  Upgrade recommendations are weighted against driver profile, car architecture, and remaining cap. Upgrade ROI index for {selectedTeam === "RacingBulls" ? "Racing Bulls" : selectedTeam === "AstonMartin" ? "Aston Martin" : selectedTeam}: <span style={{ color, fontWeight: 700 }}>{(t.upgradeROI * 100).toFixed(0)}%</span>
                </div>
              </div>

              {analysis.upgrades.map((u, i) => (
                <div key={i} className="upgrade-row" style={{
                  background: "#100C00", border: "1px solid #2A1F00", borderRadius: 8,
                  padding: "18px 20px", marginBottom: 10,
                  borderLeft: `3px solid ${priorityColor[u.priority]}`,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>{u.area}</div>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={{ background: priorityColor[u.priority] + "22", color: priorityColor[u.priority], border: `1px solid ${priorityColor[u.priority]}44`, padding: "2px 10px", borderRadius: 99, fontSize: 10, fontFamily: "Space Mono", letterSpacing: 1 }}>
                        {u.priority}
                      </span>
                      <span style={{ fontFamily: "Space Mono", fontSize: 11, color: "#8A6800" }}>~${u.costEstM}M</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: "#9A7800", lineHeight: 1.5, marginBottom: 12 }}>{u.rationale}</div>
                  <div>
                    <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", marginBottom: 4 }}>IMPACT SCORE</div>
                    <Meter value={u.impactScore} max={10} color={priorityColor[u.priority]} />
                    <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", marginTop: 4 }}>{u.impactScore}/10</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── HISTORY TAB ── */}
          {activeTab === "history" && (
            <div className="slide-in">
              <div style={{ background: "#100C00", border: "1px solid #2A1F00", borderRadius: 8, padding: 20, marginBottom: 16 }}>
                <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", letterSpacing: 3, marginBottom: 16 }}>5-YEAR CONSTRUCTORS' POINTS HISTORY</div>
                <div style={{ display: "flex", gap: 0, alignItems: "flex-end", height: 140 }}>
                  {[2021, 2022, 2023, 2024, 2025].map(yr => {
                    const pts = t.constructorPoints[yr];
                    const maxPts = Math.max(...Object.values(t.constructorPoints));
                    const pct = maxPts > 0 ? (pts / maxPts) * 100 : 0;
                    return (
                      <div key={yr} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "0 6px" }}>
                        <div style={{ fontSize: 11, fontFamily: "Space Mono", color }}>{pts}</div>
                        <div style={{ width: "100%", borderRadius: "4px 4px 0 0", background: `linear-gradient(180deg, ${color} 0%, ${color}66 100%)`, height: `${Math.max(pct, 4)}%`, transition: "height 0.8s cubic-bezier(.4,0,.2,1)" }} />
                        <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200" }}>{yr}</div>
                        <div style={{ fontSize: 9, fontFamily: "Space Mono", color: "#4A3800" }}>P{t.position[yr]}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Full grid comparison table */}
              <div style={{ background: "#100C00", border: "1px solid #2A1F00", borderRadius: 8, padding: 20 }}>
                <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", letterSpacing: 3, marginBottom: 16 }}>FULL GRID — 5-YEAR POINTS COMPARISON</div>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, fontFamily: "Space Mono" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #2A1F00" }}>
                        <th style={{ textAlign: "left", padding: "6px 8px", color: "#6B5200", fontWeight: 400 }}>Team</th>
                        {[2021, 2022, 2023, 2024, 2025].map(y => (
                          <th key={y} style={{ textAlign: "right", padding: "6px 8px", color: "#6B5200", fontWeight: 400 }}>{y}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(TEAMS).sort((a, b) => b[1].constructorPoints[2025] - a[1].constructorPoints[2025]).map(([key, team]) => (
                        <tr key={key} style={{ borderBottom: "1px solid #0D0900", background: key === selectedTeam ? team.color + "0A" : "transparent" }}>
                          <td style={{ padding: "8px 8px", color: key === selectedTeam ? team.color : "#555", fontWeight: key === selectedTeam ? 700 : 400 }}>
                            {key === "RacingBulls" ? "Racing Bulls" : key === "AstonMartin" ? "Aston Martin" : key}
                          </td>
                          {[2021, 2022, 2023, 2024, 2025].map(y => (
                            <td key={y} style={{ textAlign: "right", padding: "8px 8px", color: key === selectedTeam ? team.color : "#444" }}>
                              {team.constructorPoints[y]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ── AI TAB ── */}
          {activeTab === "ai" && (
            <div className="slide-in">
              <div style={{ background: "#100C00", border: "1px solid #2A1F00", borderRadius: 8, padding: 24 }}>
                <div style={{ fontSize: 10, fontFamily: "Space Mono", color: "#6B5200", letterSpacing: 3, marginBottom: 8 }}>AI DEEP-DIVE ANALYSIS</div>
                <div style={{ fontSize: 13, color: "#8A6800", lineHeight: 1.6, marginBottom: 20 }}>
                  Generate a live AI technical assessment for <span style={{ color }}>{selectedTeam === "RacingBulls" ? "Racing Bulls" : selectedTeam === "AstonMartin" ? "Aston Martin" : selectedTeam}</span> — analysing their structural bottleneck, driver-car fit, and 2026 strategy.
                </div>
                <button onClick={fetchAIInsight} disabled={aiLoading}
                  style={{
                    background: aiLoading ? "#1A1200" : color + "22",
                    border: `1px solid ${aiLoading ? "#3A2800" : color + "66"}`,
                    color: aiLoading ? "#6B5200" : color,
                    padding: "12px 28px", borderRadius: 4, cursor: aiLoading ? "not-allowed" : "pointer",
                    fontFamily: "Rajdhani, sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: "uppercase",
                    transition: "all 0.2s",
                  }}>
                  {aiLoading ? "ANALYSING..." : "RUN AI ANALYSIS"}
                </button>

                {aiLoading && (
                  <div style={{ marginTop: 24, fontFamily: "Space Mono", fontSize: 11, color: "#4A3800", animation: "pulse 1.2s infinite", letterSpacing: 2 }}>
                    PROCESSING TELEMETRY DATA...
                  </div>
                )}
                {aiInsight && !aiLoading && (
                  <div style={{ marginTop: 24, background: color + "0A", border: `1px solid ${color}22`, borderRadius: 6, padding: 20 }}>
                    <div style={{ fontSize: 10, fontFamily: "Space Mono", color, letterSpacing: 3, marginBottom: 12 }}>◆ AI ASSESSMENT</div>
                    <div style={{ fontSize: 14, color: "#D4C87A", lineHeight: 1.8, whiteSpace: "pre-wrap" }}>{aiInsight}</div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
