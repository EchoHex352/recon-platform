import { useState } from 'react';

export default function VehicleIntake() {
  const [formData, setFormData] = useState({
    vin: '', year: new Date().getFullYear(), make: '', model: '', 
    mileage: '', priority: 'medium'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Vehicle created! In production this calls: POST /api/vehicles/intake');
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Vehicle Intake</h1>
      <div className="bg-white rounded-xl shadow-lg p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <input type="text" placeholder="VIN" className="w-full px-4 py-3 border rounded-lg" required />
            <input type="number" placeholder="Year" className="w-full px-4 py-3 border rounded-lg" required />
            <input type="text" placeholder="Make" className="w-full px-4 py-3 border rounded-lg" required />
            <input type="text" placeholder="Model" className="w-full px-4 py-3 border rounded-lg" required />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700">
            Create Vehicle Intake
          </button>
        </form>
      </div>
    </div>
  );
}
