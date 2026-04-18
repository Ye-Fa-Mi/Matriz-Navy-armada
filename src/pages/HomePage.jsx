
export default function HomePage({ programs, navigate }) {
  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-label">Portal Académico</div>
        <h2>Planes de Estudio</h2>
        <p>
          Consulta los programas académicos de la Escuela Naval de Suboficiales,
          sus semestres, asignaturas y descripciones técnicas.
        </p>
        <div className="hero-meta">
          <div className="hero-meta-item">📚 <strong>{programs.length}</strong> programas</div>
          <div className="hero-meta-item">
            🎓 <strong>{programs.reduce((a, p) => a + p.totalCredits, 0)}</strong> créditos totales
          </div>
          <div className="hero-meta-item">🏫 <strong>ENSUB</strong> Colombia</div>
        </div>
      </div>

      <div className="section-title">
        <h3>Programas disponibles</h3>
      </div>

      <div className="programs-grid">
        {programs.map((program) => (
          <div
            key={program.id}
            className="program-card"
            onClick={() => navigate({ view: "program", programId: program.id })}
          >
            <div className="program-card-icon">{program.icon}</div>
            <h4>{program.name}</h4>
            <p>{program.description}</p>
            <div className="program-card-meta">
              <span className="meta-pill highlight">{program.totalCredits} cr</span>
              <span className="meta-pill">{program.duration}</span>
              <span className="meta-pill">{program.semesters.length} sem.</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        background: "var(--navy-50)",
        border: "1px solid var(--navy-100)",
        borderRadius: "var(--radius-md)",
        padding: "20px 24px",
        display: "flex",
        gap: "32px",
        flexWrap: "wrap",
        alignItems: "center"
      }}>
        <div style={{ flex: 1, minWidth: "200px" }}>
          <div style={{ fontSize: ".7rem", fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--navy-500)", marginBottom: "4px" }}>Información institucional</div>
          <div style={{ fontSize: ".85rem", color: "var(--gray-700)", lineHeight: "1.6" }}>
            Los planes de estudio están sujetos al reglamento académico de la Armada Nacional de Colombia. 
            Las asignaturas marcadas con <strong>(*)</strong> requieren prerrequisitos.
          </div>
        </div>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          {[
            { icon: "📘", label: "T = Teórico" },
            { icon: "🔬", label: "TP = Teórico-Práctico" },
            { icon: "⭐", label: "(*) = Con prerrequisito" },
          ].map((item) => (
            <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: ".78rem", color: "var(--gray-600)" }}>
              <span>{item.icon}</span> {item.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
