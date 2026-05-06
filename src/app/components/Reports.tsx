import { useState } from 'react';
import { Download, ChevronDown } from 'lucide-react';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';

export default function Reports() {
  const [dateRange, setDateRange] = useState('month');

  // Bookings Trend Data
  const bookingsTrendData = [
    { day: 'May 1', bookings: 12 },
    { day: 'May 2', bookings: 15 },
    { day: 'May 3', bookings: 18 },
    { day: 'May 4', bookings: 14 },
    { day: 'May 5', bookings: 20 },
    { day: 'May 6', bookings: 17 },
  ];

  // Bookings by Sport Data
  const sportData = [
    { name: 'Tennis', value: 35, color: '#FF6B35' },
    { name: 'Football', value: 28, color: '#3B82F6' },
    { name: 'Basketball', value: 18, color: '#2E7D32' },
    { name: 'Badminton', value: 12, color: '#F9A825' },
    { name: 'Other', value: 7, color: '#9333EA' },
  ];

  // Most Active Users Data
  const activeUsersData = [
    { name: 'Ahmed Hassan', bookings: 24 },
    { name: 'Sarah Mohammed', bookings: 18 },
    { name: 'Omar Ali', bookings: 15 },
    { name: 'Fatima Abdullah', bookings: 12 },
    { name: 'Khalid Ibrahim', bookings: 9 },
  ];

  // Session Usage Data
  const sessionUsageData = [
    { week: 'Week 1', sessions: 45 },
    { week: 'Week 2', sessions: 52 },
    { week: 'Week 3', sessions: 48 },
    { week: 'Week 4', sessions: 61 },
  ];

  const handleExport = () => {
    console.log('Exporting reports...');
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-white font-bold" style={{ fontSize: '2rem' }}>
              Reports
            </h2>
            <span className="px-3 py-1 rounded-lg" style={{
              background: 'rgba(59, 130, 246, 0.1)',
              color: '#3B82F6',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              fontSize: '0.75rem',
              fontWeight: '600',
              textTransform: 'uppercase',
            }}>
              View Only
            </span>
          </div>
          <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
            Analytics and insights for your company's booking activity
          </p>
        </div>
      </div>

      {/* Filters and Export */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <span style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>Date Range:</span>
          <div className="relative">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 rounded-xl transition-all cursor-pointer"
              style={{
                background: '#0A0A0A',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: '#FFFFFF',
                fontSize: '0.875rem',
                fontWeight: '500',
                minWidth: '150px',
              }}
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#B8B8B8' }} />
          </div>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-6 py-2 rounded-xl transition-all"
          style={{
            background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
            color: '#FFFFFF',
            fontSize: '0.875rem',
            fontWeight: '600',
            boxShadow: '0 4px 20px rgba(255, 107, 53, 0.25)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 6px 24px rgba(255, 107, 53, 0.4), 0 0 40px rgba(255, 107, 53, 0.2)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(255, 107, 53, 0.25)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <Download size={18} />
          Export Reports
        </button>
      </div>

      {/* Charts Grid */}
      <div className="space-y-6">
        {/* Bookings Trend */}
        <div className="relative" style={{
          background: '#0A0A0A',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.8)',
        }}>
          <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{
            background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
            opacity: 0.8,
          }} />
          <h3 className="text-white font-bold mb-6" style={{ fontSize: '1.25rem' }}>
            Bookings Trend This Month
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={bookingsTrendData}>
              <defs>
                <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#FF6B35" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
              <XAxis
                dataKey="day"
                stroke="#B8B8B8"
                style={{ fontSize: '0.75rem' }}
              />
              <YAxis
                stroke="#B8B8B8"
                style={{ fontSize: '0.75rem' }}
              />
              <Tooltip
                contentStyle={{
                  background: '#0A0A0A',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#FFFFFF',
                }}
              />
              <Line
                type="monotone"
                dataKey="bookings"
                stroke="#FF6B35"
                strokeWidth={3}
                fill="url(#colorBookings)"
                dot={{ fill: '#FF6B35', strokeWidth: 2, r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Row with 2 Charts */}
        <div className="grid grid-cols-2 gap-6">
          {/* Bookings by Sport */}
          <div className="relative" style={{
            background: '#0A0A0A',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.8)',
          }}>
            <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              opacity: 0.8,
            }} />
            <h3 className="text-white font-bold mb-6" style={{ fontSize: '1.25rem' }}>
              Bookings by Sport
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sportData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label={(entry) => `${entry.name}: ${entry.value}%`}
                  labelStyle={{ fontSize: '0.75rem', fill: '#FFFFFF' }}
                >
                  {sportData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#0A0A0A',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#FFFFFF',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Most Active Users */}
          <div className="relative" style={{
            background: '#0A0A0A',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.8)',
          }}>
            <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              opacity: 0.8,
            }} />
            <h3 className="text-white font-bold mb-6" style={{ fontSize: '1.25rem' }}>
              Most Active Users (Top 5)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={activeUsersData}
                layout="vertical"
                margin={{ left: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                <XAxis
                  type="number"
                  stroke="#B8B8B8"
                  style={{ fontSize: '0.75rem' }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#B8B8B8"
                  style={{ fontSize: '0.75rem' }}
                  width={120}
                />
                <Tooltip
                  contentStyle={{
                    background: '#0A0A0A',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#FFFFFF',
                  }}
                />
                <Bar dataKey="bookings" fill="#FF6B35" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Session Usage Over Time */}
        <div className="relative" style={{
          background: '#0A0A0A',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.8)',
        }}>
          <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{
            background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
            opacity: 0.8,
          }} />
          <h3 className="text-white font-bold mb-6" style={{ fontSize: '1.25rem' }}>
            Session Usage Over Time
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sessionUsageData}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF6B35" />
                  <stop offset="100%" stopColor="#FF8555" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
              <XAxis
                dataKey="week"
                stroke="#B8B8B8"
                style={{ fontSize: '0.75rem' }}
              />
              <YAxis
                stroke="#B8B8B8"
                style={{ fontSize: '0.75rem' }}
              />
              <Tooltip
                contentStyle={{
                  background: '#0A0A0A',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#FFFFFF',
                }}
              />
              <Bar dataKey="sessions" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
