import React, { useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthScreen } from './components/auth/AuthScreen';
import { ToastContainer } from './components/common/ToastContainer';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';

const AppShell: React.FC = () => {
  const { currentUser } = useApp();
  const [adminPreviewStudent, setAdminPreviewStudent] = useState(false);

  useEffect(() => {
    setAdminPreviewStudent(false);
  }, [currentUser?.id, currentUser?.role]);

  if (!currentUser) {
    return (
      <>
        <AuthScreen />
        <ToastContainer />
      </>
    );
  }

  const showAdminConsole = currentUser.role === 'admin' && !adminPreviewStudent;

  return (
    <div className="app-shell">
      <Navbar
        adminPreviewStudent={adminPreviewStudent}
        onToggleAdminPreview={() => setAdminPreviewStudent((prev) => !prev)}
      />

      {showAdminConsole ? (
        <AdminDashboard />
      ) : (
        <StudentDashboard isAdminPreview={currentUser.role === 'admin' && adminPreviewStudent} />
      )}

      <Footer />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
