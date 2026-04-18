export default function ProgramPage({ program, navigate, goHome }) {
  const totalSubjects = program.semesters.reduce(
    (acc, s) => acc + s.tracks.reduce((a, t) => a + t.subjects.length, 0),
    0
  );

  return (
    <div>
      <div className="breadcrumb">
        <span className="breadcrumb-link" onClick={goHome}>Inicio</span>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-current">{program.name}</span>
      </div>

    
      <div className="page-hero">
        <div className="page-hero-label">Plan de Estudios</div>
        <h2>{program.name}</h2>
        <p>{program.description}</p>
        <div className="hero-meta">
          <div className="hero-meta-item">📚 <strong>{program.totalCredits}</strong> créditos</div>
          <div className="hero-meta-item">📅 <strong>{program.duration}</strong></div>
          <div className="hero-meta-item">📋 <strong>{totalSubjects}</strong> asignaturas</div>
        </div>
      </div>

      <div className="section-title">
        <h3>Semestres del programa</h3>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
        {program.semesters.map((sem) => {
          const subCount = sem.tracks.reduce((a, t) => a + t.subjects.length, 0);
          const credits = sem.tracks.reduce(
            (a, t) => a + t.subjects.reduce((b, s) => b + (s.credits || 0), 0),
            0
          );
          const trackNames = sem.tracks.map((t) => t.name);

          return (
            <div
              key={sem.id}
              className="program-card"
              onClick={() => navigate({ view: "semester", programId: program.id, semesterId: sem.id })}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                <div style={{
                  background: "var(--navy-800)",
                  color: "var(--white)",
                  fontFamily: "var(--font-mono)",
                  fontSize: ".72rem",
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: "4px",
                  letterSpacing: ".5px"
                }}>{sem.shortLabel}</div>
                <span style={{ fontSize: ".75rem", color: "var(--gray-400)", fontFamily: "var(--font-mono)" }}>{credits} cr</span>
              </div>
              <h4 style={{ marginBottom: "8px" }}>{sem.label}</h4>
              <p style={{ fontSize: ".78rem" }}>
                {trackNames.length === 1 ? trackNames[0] : `${trackNames.length} módulos / especializaciones`}
              </p>
              <div className="program-card-meta">
                <span className="meta-pill highlight">{subCount} asignaturas</span>
                {sem.tracks.length > 1 && <span className="meta-pill">{sem.tracks.length} tracks</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
