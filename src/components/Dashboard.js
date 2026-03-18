import { useState } from 'react';

export default function Dashboard() {
  const [stats] = useState({
    total_vehicles: 12,
    avg_days_in_recon: 4.2,
    total_estimated_cost: 48500,
    status_breakdown: {
      intake: 2,
      inspected: 1,
      in_recon: 6,
      with_vendor: 2,
      ready_for_qc: 1
    }
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <KPICard icon="🚗" label="Vehicles in Recon" value={stats.total_vehicles} color="blue" />
        <KPICard icon="⏱️" label="Avg Days" value={`${stats.avg_days_in_recon} days`} color="green" target="Target: ≤5" />
        <KPICard icon="💰" label="Total Cost" value={`$${stats.total_estimated_cost.toLocaleString()}`} color="purple" />
        <KPICard icon="✅" label="Ready for QC" value={stats.status_breakdown.ready_for_qc} color="orange" />
      </div>
    </div>
  );
}

function KPICard({ icon, label, value, color, target }) {
  const colors = { blue: 'bg-blue-500', green: 'bg-green-500', purple: 'bg-purple-500', orange: 'bg-orange-500' };
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-12 h-12 ${colors[color]} rounded-lg flex items-center justify-center text-2xl`}>{icon}</div>
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </div>
      {target && <p className="text-xs text-gray-500">{target}</p>}
    </div>
  );
}
