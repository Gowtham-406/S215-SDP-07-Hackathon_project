import { useState } from "react";
import LoginPage from "./components/LoginPage";
import SignUpPage from "./components/SignUpPage";
import LMSNavigation from "./components/LMSNavigation";
import Dashboard from "./components/Dashboard";
import AssignmentSubmission from "./components/AssignmentSubmission";
import CoursesView from "./components/CoursesView";
import BooksReferences from "./components/BooksReferences";
import WorkbooksView from "./components/WorkbooksView";

import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [authView, setAuthView] = useState<"login" | "signup">("login");

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState("dashboard");

  const [studentInfo, setStudentInfo] = useState<{ studentId: string; name: string; email?: string; phone?: string } | null>(null);

const handleLogin = (user: { studentId: string; name: string; email?: string; phone?: string }) => {
  setIsLoggedIn(true);
  setStudentInfo(user);
};



  const handleLogout = () => {
    setIsLoggedIn(false);
    setStudentInfo(null);
    setCurrentView("dashboard");
    setAuthView("login");
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "dashboard":
        return <Dashboard />;
      case "courses":
        return <CoursesView />;
      case "assignments":
        return <AssignmentSubmission />;
      case "library":
        return <BooksReferences />;
      case "workbooks":
        return <WorkbooksView />;

      case "profile":
        return (
    <div className="p-6">
      <h2 className="text-3xl font-bold">Profile</h2>
      <div className="mt-4 bg-card p-6 rounded-lg border">
        <p><strong>Student ID:</strong> {studentInfo?.studentId}</p>
        <p><strong>Name:</strong> {studentInfo?.name}</p>
        <p><strong>Email:</strong> {studentInfo?.email}</p>
        <p><strong>Phone:</strong> {studentInfo?.phone}</p>
      </div>
    </div>
  );
      default:
        return <Dashboard />;
    }
  };

  // ===== AUTH SCREEN =====
  if (!isLoggedIn) {
    return (
      <>
        {authView === "login" ? (
          <LoginPage onLogin={handleLogin} setAuthView={setAuthView} />
        ) : (
          <SignUpPage setAuthView={setAuthView} />
        )}
        <Toaster />
      </>
    );
  }

  // ===== LOGGED IN UI =====
  return (
    <div className="h-screen flex bg-background">

      <LMSNavigation currentView={currentView} setCurrentView={setCurrentView} />

      {/* 🔥 FIXED ALWAYS-RED LOGOUT BUTTON */}
      <div className="fixed top-0 left-64 right-0 flex justify-end p-4 bg-white border-b z-50">
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#e02424",  // 🔥 TRUE RED COLOR
            color: "white",              // white text
          }}
          className="px-4 py-2 rounded-md font-semibold shadow 
                     hover:opacity-90 active:opacity-80 transition-all"
        >
          Logout
        </button>
      </div>

      <main className="flex-1 mt-20 p-6 overflow-auto">
        {renderCurrentView()}
      </main>
    </div>
  );
}
