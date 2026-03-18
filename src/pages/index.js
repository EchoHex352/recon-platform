import { useState, useEffect } from 'react';
import Head from 'next/head';
import Sidebar from '../components/Sidebar';
import Dashboard from '../components/Dashboard';
import VehicleIntake from '../components/VehicleIntake';
import WIPBoard from '../components/WIPBoard';
import WorkOrders from '../components/WorkOrders';
import Vendors from '../components/Vendors';
import QCInspection from '../components/QCInspection';
import Reports from '../components/Reports';

export default function Home() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData, token) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setCurrentView('dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-bold text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <>
      <Head>
        <title>Recon Platform - Enterprise Reconditioning Management</title>
        <meta name="description" content="Enterprise dealership reconditioning platform" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Top Navigation */}
        <nav className="bg-gray-900 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h1 className="text-2xl font-bold">Recon Platform</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm opacity-75">👤 {user.name} ({user.role})</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-semibold transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </nav>

        <div className="flex">
          <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
          
          <main className="flex-1 p-8">
            {currentView === 'dashboard' && <Dashboard />}
            {currentView === 'intake' && <VehicleIntake />}
            {currentView === 'wip' && <WIPBoard />}
            {currentView === 'work-orders' && <WorkOrders />}
            {currentView === 'vendors' && <Vendors />}
            {currentView === 'qc' && <QCInspection />}
            {currentView === 'reports' && <Reports />}
          </main>
        </div>
      </div>
    </>
  );
}

function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('demo@reconplatform.com');
  const [password, setPassword] = useState('demo123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Demo mode
    if (email === 'demo@reconplatform.com' && password === 'demo123') {
      const demoUser = {
        id: 1,
        name: 'Demo User',
        email: 'demo@reconplatform.com',
        role: 'manager'
      };
      setTimeout(() => {
        onLogin(demoUser, 'demo-token');
        setLoading(false);
      }, 500);
      return;
    }

    // In production, make API call here
    setError('Invalid credentials. Use demo@reconplatform.com / demo123');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <svg className="w-16 h-16 mx-auto text-blue-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h1 className="text-3xl font-bold text-gray-900">Recon Platform</h1>
          <p className="text-gray-600 mt-2">Enterprise Reconditioning Management</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
            <p className="font-semibold mb-1">Demo Credentials:</p>
            <p>Email: demo@reconplatform.com</p>
            <p>Password: demo123</p>
          </div>
        </form>
      </div>
    </div>
  );
}
