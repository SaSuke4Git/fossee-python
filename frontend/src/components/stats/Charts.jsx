import React from 'react';
import { 
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';

const softwareData = [
  { name: 'Python', value: 320, color: '#2563eb' }, // brand-600
  { name: 'Linux', value: 250, color: '#f59e0b' },  // amber-500
  { name: 'Scilab', value: 180, color: '#10b981' }, // emerald-500
  { name: 'eSim', value: 110, color: '#8b5cf6' },   // violet-500
  { name: 'OpenFOAM', value: 90, color: '#ec4899' }, // pink-500
];

const monthlyData = [
  { month: 'Jan', count: 45 },
  { month: 'Feb', count: 52 },
  { month: 'Mar', count: 85 },
  { month: 'Apr', count: 65 },
  { month: 'May', count: 90 },
  { month: 'Jun', count: 110 },
  { month: 'Jul', count: 130 },
  { month: 'Aug', count: 105 },
  { month: 'Sep', count: 95 },
  { month: 'Oct', count: 140 },
  { month: 'Nov', count: 120 },
  { month: 'Dec', count: 80 },
];

const Charts = () => {
  return (
    <div className="space-y-6">
      
      {/* Container 1: Bar Chart 
          Visualizes the 12-month array using ResponsiveContainer to maintain fluidity
          across desktop and mobile views. The CartesianGrid is simplified for clarity.
      */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:p-8">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-900">Monthly Workshop Trend</h3>
          <p className="text-sm text-gray-500">Total bookings over the last year</p>
        </div>
        
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
              <Tooltip 
                cursor={{ fill: '#f3f4f6' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Screen Reader Only fallback */}
        <table className="sr-only">
          <caption>Monthly workshop trend data</caption>
          <thead>
            <tr><th scope="col">Month</th><th scope="col">Count</th></tr>
          </thead>
          <tbody>
            {monthlyData.map((d) => (
              <tr key={d.month}><td>{d.month}</td><td>{d.count}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

        {/* Container 2: Pie Chart 
            Displays proportional software usage. Outer/Inner radius configs create a modern 
            'donut' aesthetic. Legend is attached to the bottom for optimal mobile flow.
        */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:p-8">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-900">Distribution by Software</h3>
          <p className="text-sm text-gray-500">Proportion of technologies taught</p>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={softwareData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {softwareData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconType="circle"
                wrapperStyle={{ fontSize: '14px', fontWeight: '500', color: '#1f2937' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Screen Reader Only fallback */}
        <table className="sr-only">
          <caption>Workshop distribution by software type</caption>
          <thead>
            <tr><th scope="col">Software</th><th scope="col">Total Workshops</th></tr>
          </thead>
          <tbody>
            {softwareData.map((s) => (
              <tr key={s.name}><td>{s.name}</td><td>{s.value}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Charts;
