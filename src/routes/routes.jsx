import HomePage from "../pages/HomePage";
import ProgramPage from "../pages/ProgramPage";
import SemesterPage from "../pages/SemesterPage";
import SubjectPage from "../pages/SubjectPage";

export default function Router({ routeState, navigate, goHome, programs }) {
  const currentProgram = programs.find((p) => p.id === routeState.programId);
  const currentSemester = currentProgram?.semesters.find((s) => s.id === routeState.semesterId);
  const currentTrack = currentSemester?.tracks.find((t) => t.id === routeState.trackId);
  const currentSubject = currentTrack?.subjects[routeState.subjectIndex];

  if (routeState.view === "home" || !routeState.view) {
    return <HomePage programs={programs} navigate={navigate} />;
  }

  if (routeState.view === "program") {
    return (
      <ProgramPage
        program={currentProgram}
        navigate={navigate}
        goHome={goHome}
      />
    );
  }

  if (routeState.view === "semester") {
    return (
      <SemesterPage
        program={currentProgram}
        semester={currentSemester}
        navigate={navigate}
        goHome={goHome}
      />
    );
  }

  if (routeState.view === "subject") {
    return (
      <SubjectPage
        program={currentProgram}
        semester={currentSemester}
        track={currentTrack}
        subject={currentSubject}
        navigate={navigate}
        goHome={goHome}
      />
    );
  }

  return <HomePage programs={programs} navigate={navigate} />;
}
