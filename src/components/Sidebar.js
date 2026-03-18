export default function Sidebar({ currentView, setCurrentView }) {
  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'intake', icon: '🚗', label: 'Vehicle Intake' },
    { id: 'wip', icon: '📋', label: 'WIP Board' },
    { id: 'work-orders', icon: '🔧', label: 'Work Orders' },
    { id: 'vendors', icon: '👥', label: 'Vendors' },
    { id: 'qc', icon: '✅', label: 'QC Inspection' },
    { id: 'reports', icon: '📈', label: 'Reports' }
  ];

  return (
    <aside className="w-64 bg-white shadow-lg min-h-screen">
      <nav className="p-4">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
              currentView === item.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
