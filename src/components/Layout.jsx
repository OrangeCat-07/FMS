import React from 'react';
import { Outlet, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 text-center border-b border-slate-800">
          <h1 className="text-xl font-bold tracking-tight">NIT Sikkim</h1>
          <p className="text-xs text-slate-400 mt-1 uppercase">Feedback System</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {/* Dashboard Link */}
          <Link to="/" className="block p-3 rounded hover:bg-slate-800 transition-colors">
            🏠 Dashboard
          </Link>
          
          {/* Conditional Links based on Role */}
          {user?.role === 'student' && (
            <Link to="/submit-feedback" className="block p-3 rounded hover:bg-slate-800 transition-colors">
              📝 Submit Feedback
            </Link>
          )}
          
          {(user?.role === 'faculty' || user?.role === 'admin') && (
            <Link to="/view-reports" className="block p-3 rounded hover:bg-slate-800 transition-colors">
              📊 View Reports
            </Link>
          )}

          {user?.role === 'admin' && (
            <Link to="/manage-users" className="block p-3 rounded hover:bg-slate-800 transition-colors">
              ⚙️ Manage Users
            </Link>
          )}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-slate-800 bg-slate-950">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold">
              {user?.username?.charAt(0) || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">{user?.username}</p>
              <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full py-2 px-4 bg-red-600 hover:bg-red-700 rounded text-sm font-semibold transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-8">
          <h2 className="text-lg font-semibold text-gray-700">
            {user?.role.charAt(0).toUpperCase() + user?.role.slice(1)} Portal
          </h2>
          <div className="text-sm text-gray-500">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </header>

        {/* Dynamic Content (This is where DashboardRouter renders) */}
        <section className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default Layout;