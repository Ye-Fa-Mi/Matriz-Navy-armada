import { TECH_DESCRIPTIONS } from "../../data";

const SUBJECT_ICONS = {
  ING: "🔧", CES: "📐", CNS: "⚓", HLI: "📖", CAE: "📊",
  CSD: "🩺", CMR: "🌊", EEV: "⚖️", CJS: "⚖️", CSH: "📜",
  TIA: "💻", CNA: "⚙️", "–": "📋",
};

function getIcon(code) {
  const prefix = code?.slice(0, 3).toUpperCase();
  return SUBJECT_ICONS[prefix] || "📚";
}

export default function SubjectPage({ program, semester, track, subject, navigate, goHome }) {
  const desc = TECH_DESCRIPTIONS[subject.code] || TECH_DESCRIPTIONS["–"];

  const goToSemester = () =>
    navigate({ view: "semester", programId: program.id, semesterId: semester.id });

  return (
    <div className="subject-detail">
      <div className="breadcrumb">
        <span className="breadcrumb-link" onClick={goHome}>Inicio</span>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-link" onClick={() => navigate({ view: "program", programId: program.id })}>
          {program.shortName}
        </span>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-link" onClick={goToSemester}>{semester.label}</span>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-current">{subject.name}</span>
      </div>

      <div className="back-btn" onClick={goToSemester}>
        <span className="back-arrow">←</span> Volver a {semester.label}
      </div>

      <div className="subject-detail-header">
        <div className="subject-detail-icon">{getIcon(subject.code)}</div>
        <div className="subject-detail-info">
          <div className="code-badge">{subject.code}</div>
          <h2>{subject.name}</h2>
          <div className="subject-stats">
            <div className="stat-chip">
              💎 <span className="stat-val">{subject.credits}</span>
              {subject.credits === 1 ? " crédito" : " créditos"}
            </div>
            {subject.htp && (
              <div className="stat-chip">
                🕐 <span className="stat-val">{subject.htp}</span> h presenciales
              </div>
            )}
            {subject.hti && (
              <div className="stat-chip">
                📚 <span className="stat-val">{subject.hti}</span> h independientes
              </div>
            )}
            {subject.htp && subject.hti && (
              <div className="stat-chip">
                📋 <span className="stat-val">{subject.htp + subject.hti}</span> h totales
              </div>
            )}
            <div className="stat-chip">
              📂 <span className="stat-val">{track.name.split(":").pop().trim()}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="tech-desc-card">
        <div className="tech-desc-header">
          <span className="header-icon">📖</span>
          <h3>Descripción Técnica</h3>
        </div>
        <div className="tech-desc-body">
          <p>{desc.description}</p>

          {desc.topics && desc.topics.length > 0 && (
            <>
              <div style={{
                fontSize: ".72rem",
                fontWeight: 600,
                letterSpacing: "1.4px",
                textTransform: "uppercase",
                color: "var(--gray-500)",
                marginBottom: "10px",
                marginTop: "8px"
              }}>
                Temas principales
              </div>
              <div className="tech-topics">
                {desc.topics.map((t) => (
                  <span key={t} className="topic-tag">{t}</span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      <div style={{
        background: "var(--white)",
        border: "1px solid var(--gray-200)",
        borderRadius: "var(--radius-md)",
        padding: "20px 24px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: "16px"
      }}>
        {[
          { label: "Programa", value: program.shortName, icon: "🏫" },
          { label: "Semestre", value: semester.label, icon: "📅" },
          { label: "Módulo", value: track.name.split(":").pop().trim(), icon: "📂" },
          { label: "Código", value: subject.code, icon: "🔑", mono: true },
          { label: "Créditos", value: subject.credits, icon: "💎", mono: true },
          { label: "Tipo", value: subject.code.startsWith("–") ? "T — Teórico" : "TP — Teórico-Práctico", icon: "🔬" },
        ].map((item) => (
          <div key={item.label} style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
            <div style={{ fontSize: ".68rem", fontWeight: 600, letterSpacing: "1.2px", textTransform: "uppercase", color: "var(--gray-400)" }}>
              {item.icon} {item.label}
            </div>
            <div style={{
              fontSize: ".88rem",
              fontWeight: 500,
              color: "var(--gray-800)",
              fontFamily: item.mono ? "var(--font-mono)" : "inherit"
            }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "24px" }}>
        <button
          className="back-btn"
          style={{ background: "var(--gray-100)", padding: "10px 18px", borderRadius: "var(--radius-sm)", fontSize: ".82rem" }}
          onClick={goToSemester}
        >
          ← Ver todas las asignaturas del semestre
        </button>
      </div>
    </div>
  );
}
