import React, { useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import NotFound from "./pages/NotFound.jsx";
import Profile from "./pages/Profile.jsx";
import ExploreCourses from "./pages/ExploreCourses.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import { useAuth } from "./hooks/useAuth.js";
import Sidebar from "./components/Sidebar.jsx";
import Settings from "./pages/Settings.jsx";
import Forum from "./pages/Forum.jsx";
import Forums from "./pages/Forums.jsx";
import Certificates from "./pages/Certificates.jsx";
import Notes from './pages/Notes.jsx'
import Notifications from "./pages/Notifications.jsx";

/* NUEVO */
import Exams from "./pages/Exams.jsx";
import TakeExam from "./pages/TakeExam.jsx";
import ExamResult from "./pages/ExamResult.jsx";
import AdminExams from "./pages/admin/AdminExams.jsx";
import AdminLessons from "./pages/admin/AdminLessons.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";

const App = () => {
  const location = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const hideLayout = ["/login", "/register"].includes(location.pathname);
  const inExam = location.pathname.startsWith("/examen/");

  return (
    <div className="min-vh-100 bg-body d-flex flex-column">
      {!hideLayout && !inExam && <Navbar />}

      <div className={hideLayout || inExam ? "" : "app-shell"}>
        {!hideLayout && !inExam && <Sidebar />}

        <div className="main-wrap d-flex flex-column">
          <main className="flex-fill container py-4">
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route
                path="/login"
                element={
                  user ? <Navigate to="/dashboard" replace /> : <Login />
                }
              />
              <Route path="/register" element={<Register />} />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <StudentDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/explorar"
                element={
                  <ProtectedRoute>
                    <ExploreCourses />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/perfil"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/foro"
                element={
                  <ProtectedRoute>
                    <Forum />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/certificados"
                element={
                  <ProtectedRoute>
                    <Certificates />
                  </ProtectedRoute>
                }
              />

              {/* NUEVO: Evaluaciones */}
              <Route
                path="/evaluaciones"
                element={
                  <ProtectedRoute>
                    <Exams />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/examen/:id"
                element={
                  <ProtectedRoute>
                    <TakeExam />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/examen/:id/resultado"
                element={
                  <ProtectedRoute>
                    <ExamResult />
                  </ProtectedRoute>
                }
              />

              {/* NUEVO: Módulos del sidebar */}
              <Route
                path="/notas"
                element={
                  <ProtectedRoute>
                    <Notes />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/foros"
                element={
                  <ProtectedRoute>
                    <Forums />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/notificaciones"
                element={
                  <ProtectedRoute>
                    <Notifications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/ajustes"
                element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                }
              />

              {/* Admin + CRUD */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/exams"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminExams />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/lessons"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminLessons />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminUsers />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {!hideLayout && !inExam && <Footer />}
        </div>
      </div>
    </div>
  );
};

export default App;
