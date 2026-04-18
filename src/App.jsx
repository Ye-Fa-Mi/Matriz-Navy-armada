import { useState } from "react";
import Router from "./routes/routes";
import { PROGRAMS } from "../data";

export default function App() {
  const [activeProgram, setActiveProgram] = useState(null);
  const [routerKey, setRouterKey] = useState(0);
  const [pendingNav, setPendingNav] = useState(null);
  const [routeState, setRouteState] = useState({ view: "home" });

  const navigate = (newRoute) => {
    setRouteState(newRoute);
    if (newRoute.programId) setActiveProgram(newRoute.programId);
    if (newRoute.view === "home") setActiveProgram(null);
  };

  const goHome = () => {
    setRouteState({ view: "home" });
    setActiveProgram(null);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-crest">⚓</div>
        <div className="header-title">
          <h1>ENSUB</h1>
          <span>Escuela Naval de Suboficiales</span>
        </div>
        <div className="header-divider" />
        <nav className="header-nav">
          <button
            className={`header-nav-btn ${routeState.view === "home" ? "active" : ""}`}
            onClick={goHome}
          >
            Programas
          </button>
          <button className="header-nav-btn">Calendario</button>
          <button className="header-nav-btn">Reglamento</button>
        </nav>
      </header>

      <aside className="app-sidebar">
        <div className="sidebar-section">
          <div className="sidebar-section-label">Programas Académicos</div>
          {PROGRAMS.map((p) => (
            <div
              key={p.id}
              className={`sidebar-item ${activeProgram === p.id ? "active" : ""}`}
              onClick={() => navigate({ view: "program", programId: p.id })}
            >
              <span className="item-icon">{p.icon}</span>
              <span>{p.shortName}</span>
              <span className="item-badge">{p.totalCredits} cr</span>
            </div>
          ))}
        </div>

        <div className="sidebar-divider" />

        <div className="sidebar-section">
          <div className="sidebar-section-label">Acceso Rápido</div>
          <div className="sidebar-item" onClick={goHome}>
            <span className="item-icon">🏠</span>
            <span>Inicio</span>
          </div>
          <div className="sidebar-item">
            <span className="item-icon">📋</span>
            <span>Plan de Estudios</span>
          </div>
          <div className="sidebar-item">
            <span className="item-icon">📅</span>
            <span>Horarios</span>
          </div>
          <div className="sidebar-item">
            <span className="item-icon">📖</span>
            <span>Reglamento Académico</span>
          </div>
        </div>

        <div className="sidebar-divider" />

        <div className="sidebar-section">
          <div className="sidebar-section-label">Soporte</div>
          <div className="sidebar-item">
            <span className="item-icon">💬</span>
            <span>Asesoría Académica</span>
          </div>
          <div className="sidebar-item">
            <span className="item-icon">📞</span>
            <span>Contacto</span>
          </div>
        </div>
      </aside>

      <main className="app-main">
        <Router routeState={routeState} navigate={navigate} goHome={goHome} programs={PROGRAMS} />
      </main>
    </div>
  );
}
