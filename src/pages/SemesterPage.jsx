import { useState } from "react";

const BADGE_LABELS = {
  comun: "Módulo Común",
  comunicaciones: "Comunicaciones",
  artilleria: "Artillería y Misiles",
  radares: "Radares",
  asw: "Armas Antisubmarinas",
  ew: "Guerra Electrónica",
};

export default function SemesterPage({ program, semester, navigate, goHome }) {
  const [activeTrack, setActiveTrack] = useState(semester.tracks[0]?.id || "");

  const selectedTrack = semester.tracks.find((t) => t.id === activeTrack);

  return (
    <div>
      <div className="breadcrumb">
        <span className="breadcrumb-link" onClick={goHome}>Inicio</span>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-link" onClick={() => navigate({ view: "program", programId: program.id })}>
          {program.shortName}
        </span>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-current">{semester.label}</span>
      </div>

   
      <div className="page-hero" style={{ marginBottom: "24px" }}>
        <div className="page-hero-label">{program.shortName}</div>
        <h2>{semester.label}</h2>
        <p>
          Selecciona un módulo o especialización para ver las asignaturas disponibles.
        </p>
        <div className="hero-meta">
          <div className="hero-meta-item">
            📋 <strong>
              {semester.tracks.reduce((a, t) => a + t.subjects.length, 0)}
            </strong> asignaturas
          </div>
          <div className="hero-meta-item">
            💎 <strong>
              {semester.tracks.reduce((a, t) => a + t.subjects.reduce((b, s) => b + (s.credits || 0), 0), 0)}
            </strong> créditos
          </div>
        </div>
      </div>

      {semester.tracks.length > 1 && (
        <div className="filter-row">
          {semester.tracks.map((track) => (
            <button
              key={track.id}
              className={`filter-btn ${activeTrack === track.id ? "active" : ""}`}
              onClick={() => setActiveTrack(track.id)}
            >
              <span className={`track-badge ${track.badge}`} style={{ marginRight: "6px", padding: "2px 8px" }}>
                {BADGE_LABELS[track.badge] || track.badge}
              </span>
              {track.name.replace(/Especialización:\s*/i, "").replace(/Módulo Común —\s*/i, "")}
            </button>
          ))}
        </div>
      )}


      {selectedTrack && (
        <>
          <div className="section-title" style={{ marginBottom: "12px" }}>
            <h3>{selectedTrack.name}</h3>
            <span className="meta-pill" style={{ fontFamily: "var(--font-mono)", fontSize: ".75rem" }}>
              {selectedTrack.subjects.reduce((a, s) => a + (s.credits || 0), 0)} cr
            </span>
          </div>
          <div className="subjects-list">
            {selectedTrack.subjects.map((subject, idx) => (
              <div key={`${subject.code}-${idx}`}
                className="subject-row"
                onClick={() =>
                  navigate({
                    view: "subject",
                    programId: program.id,
                    semesterId: semester.id,
                    trackId: selectedTrack.id,
                    subjectIndex: idx,
                  })
                }
              >
                <div className="subject-code">{subject.code}</div>
                <div className="subject-name">{subject.name}</div>
                <div className="subject-credits">
                  {subject.credits} {subject.credits === 1 ? "crédito" : "créditos"}
                  {subject.htp && (
                    <span style={{ color: "var(--gray-400)", marginLeft: "8px", fontSize: ".7rem" }}>
                      {subject.htp}h presencial
                    </span>
                  )}
                </div>
                <div className="subject-arrow">→</div>
              </div>
            ))}
          </div>
        </>
      )}

      {!selectedTrack && (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <p>Selecciona un módulo para ver las asignaturas.</p>
        </div>
      )}
    </div>
  );
}
