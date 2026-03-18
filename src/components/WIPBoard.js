export default function WIPBoard() {
  const vehicles = [
    { id: 1, vin: '1HGBH41JXMN109186', year: 2021, make: 'Honda', model: 'Accord', status: 'in_recon', days: 4, cost: 2500 },
    { id: 2, vin: '5FNRL6H76NB012345', year: 2022, make: 'Honda', model: 'Odyssey', status: 'inspected', days: 2, cost: 3200 }
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">WIP Board</h1>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50"><tr>
            <th className="px-6 py-4 text-left font-semibold">Vehicle</th>
            <th className="px-6 py-4 text-left font-semibold">Status</th>
            <th className="px-6 py-4 text-left font-semibold">Days</th>
            <th className="px-6 py-4 text-left font-semibold">Cost</th>
          </tr></thead>
          <tbody>
            {vehicles.map(v => (
              <tr key={v.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4"><strong>{v.year} {v.make} {v.model}</strong><br/><span className="text-sm text-gray-500">{v.vin}</span></td>
                <td className="px-6 py-4"><span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">{v.status}</span></td>
                <td className="px-6 py-4 font-semibold">{v.days} days</td>
                <td className="px-6 py-4">${v.cost.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
