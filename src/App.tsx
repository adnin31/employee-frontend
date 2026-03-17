import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Menu, X, LayoutDashboard, History, User as UserIcon, Users } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Login } from './features/auth/Login';
import { Profile } from './features/profile/Profile';
import { Attendance } from './features/attendance/Attendance';
import { AttendanceSummary } from './features/attendance/Summary';
import { EmployeeManagement } from './features/admin/EmployeeManagement';
import { AdminAlertListener } from './components/AdminAlertListener';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1 } },
});

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'HRD') return <Navigate to="/" replace />;
  return <>{children}</>;
};

/** Redirects already-logged-in users away from the Login page */
const GuestRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (user) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Mobile Header */}
      <header className="sm:hidden bg-white shadow py-4 px-4 flex justify-between items-center z-10">
        <h1 className="text-xl font-bold text-blue-600">EmployeeApp</h1>
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 transition-colors rounded-full text-gray-700 active:bg-gray-100">
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* Desktop Header */}
      <header className="hidden sm:block bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between h-16 items-center">
          <div className="flex gap-6 items-center">
            <h1 className="text-xl font-bold text-blue-600">EmployeeApp</h1>
            <nav className="flex gap-4">
              <Link to="/" className="text-gray-600 hover:text-gray-900 font-medium">Dashboard</Link>
              <Link to="/summary" className="text-gray-600 hover:text-gray-900 font-medium">History</Link>
              <Link to="/profile" className="text-gray-600 hover:text-gray-900 font-medium">Profile</Link>
              {user?.role === 'HRD' && (
                <Link to="/admin/employees" className="text-gray-600 hover:text-gray-900 font-medium">Employees</Link>
              )}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-500 hidden sm:block">Hello, {user?.name || user?.email}</span>
            <button onClick={logout} className="text-sm font-medium text-red-600 hover:text-red-700">Logout</button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex sm:hidden">
          <div
            className="fixed inset-0 bg-black/40 transition-opacity"
            onClick={() => setIsSidebarOpen(false)}
          />
          <div className="relative flex w-[85%] max-w-sm flex-col bg-white h-full shadow-2xl animate-in slide-in-from-left duration-300">
            <div className="p-6 pb-2 mt-4 flex justify-end">
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="p-2 text-gray-500 rounded-full hover:bg-gray-100 active:bg-gray-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="px-6 pb-6 mt-2">
              <div className="w-20 h-20 rounded-full overflow-hidden mb-5 ring-4 ring-gray-100/50 flex items-center justify-center bg-blue-50 text-blue-600 shadow-sm border border-gray-100">
                <UserIcon className="w-10 h-10" />
              </div>
              <h2 className="text-[26px] leading-none font-bold text-gray-900 tracking-tight">{user?.name || 'User Name'}</h2>
              <p className="text-sm text-gray-500 mt-2 mb-6">{user?.email}</p>
              <div className="w-full h-[1px] bg-gray-100 opacity-80 mt-2"></div>
            </div>

            <div className="px-3 flex flex-col gap-1">
              <Link to="/" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-4 px-4 py-3.5 text-gray-800 hover:bg-gray-50 rounded-2xl font-medium transition-colors">
                <LayoutDashboard className="w-[22px] h-[22px] text-gray-600" />
                Dashboard
              </Link>
              <Link to="/summary" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-4 px-4 py-3.5 text-gray-800 hover:bg-gray-50 rounded-2xl font-medium transition-colors">
                <History className="w-[22px] h-[22px] text-gray-600" />
                History
              </Link>
              <Link to="/profile" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-4 px-4 py-3.5 text-gray-800 hover:bg-gray-50 rounded-2xl font-medium transition-colors">
                <UserIcon className="w-[22px] h-[22px] text-gray-600" />
                Profile
              </Link>
              {user?.role === 'HRD' && (
                <Link to="/admin/employees" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-4 px-4 py-3.5 text-gray-800 hover:bg-gray-50 rounded-2xl font-medium transition-colors">
                  <Users className="w-[22px] h-[22px] text-gray-600" />
                  Employees
                </Link>
              )}
            </div>

            <div className="mt-auto p-6 pb-12">
              <button
                onClick={() => { setIsSidebarOpen(false); logout(); }}
                className="w-full flex justify-center py-[18px] bg-[#f4f4f5] text-gray-800 rounded-[28px] font-semibold hover:bg-gray-200 active:scale-[0.98] transition-all text-[15px]"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 w-full relative">
        {children}
        {/* Mock Admin Alert (always listening if rendered) */}
        {user?.role === 'HRD' && <AdminAlertListener />}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />

            <Route path="/" element={<ProtectedRoute><Layout><Attendance /></Layout></ProtectedRoute>} />
            <Route path="/summary" element={<ProtectedRoute><Layout><AttendanceSummary /></Layout></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Layout><Profile /></Layout></ProtectedRoute>} />
            <Route path="/admin/employees" element={<AdminRoute><Layout><EmployeeManagement /></Layout></AdminRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}
