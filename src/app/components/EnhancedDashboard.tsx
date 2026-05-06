import { useState } from 'react';
import {
  LayoutDashboard,
  Bell,
  Users,
  Calendar,
  FileText,
  BarChart3,
  Settings as SettingsIcon,
  LogOut,
  Check,
  X,
  TrendingUp,
  Moon,
  Sun,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useTheme } from '../context/ThemeContext';
import EnhancedPendingApprovals from './EnhancedPendingApprovals';
import CompanyUsers from './CompanyUsers';
import AllBookings from './AllBookings';
import Invoices from './Invoices';
import Reports from './Reports';
import Settings from './Settings';
import LogoutModal from './LogoutModal';

interface PendingApproval {
  id: string;
  userName: string;
  requestType: string;
  date: string;
  venue: string;
}

interface EnhancedDashboardProps {
  onLogout: () => void;
}

export default function EnhancedDashboard({ onLogout }: EnhancedDashboardProps) {
  const { theme, toggleTheme, colors } = useTheme();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const pendingApprovals: PendingApproval[] = [
    {
      id: '1',
      userName: 'Ahmed Hassan',
      requestType: 'Tennis Court Booking',
      date: 'May 8, 2026 - 6:00 PM',
      venue: 'Dubai Sports City',
    },
    {
      id: '2',
      userName: 'Sarah Mohammed',
      requestType: 'Basketball Court Booking',
      date: 'May 9, 2026 - 4:00 PM',
      venue: 'JBR Sports Arena',
    },
    {
      id: '3',
      userName: 'Omar Ali',
      requestType: 'Football Field Booking',
      date: 'May 10, 2026 - 7:00 PM',
      venue: 'Dubai Sports City',
    },
  ];

  const bookingsTrendData = [
    { day: 'Mon', bookings: 12 },
    { day: 'Tue', bookings: 19 },
    { day: 'Wed', bookings: 15 },
    { day: 'Thu', bookings: 22 },
    { day: 'Fri', bookings: 28 },
    { day: 'Sat', bookings: 25 },
  ];

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'approvals', icon: Bell, label: 'Pending Approvals', badge: 12 },
    { id: 'users', icon: Users, label: 'Company Users' },
    { id: 'bookings', icon: Calendar, label: 'Bookings' },
    { id: 'invoices', icon: FileText, label: 'Invoices' },
    { id: 'reports', icon: BarChart3, label: 'Reports' },
    { id: 'settings', icon: SettingsIcon, label: 'Settings' },
  ];

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleLogoutConfirm = () => {
    setShowLogoutModal(false);
    onLogout();
  };

  return (
    <div className="flex h-screen" style={{ background: colors.bgPrimary }}>
      {/* Sidebar */}
      <aside
        className="flex flex-col"
        style={{
          width: '260px',
          background: colors.bgPrimary,
          borderRight: `1px solid ${colors.border}`,
        }}
      >
        {/* Logo */}
        <div className="p-6 border-b" style={{ borderColor: colors.border }}>
          <div
            className="inline-block px-4 py-2 rounded-lg"
            style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              boxShadow: '0 4px 20px rgba(255, 107, 53, 0.25)',
            }}
          >
            <h1 className="font-extrabold text-white" style={{ fontSize: '1.25rem' }}>
              BE.FIT
            </h1>
          </div>
          <p className="mt-2" style={{ fontSize: '0.75rem', color: colors.textTertiary }}>
            Corporate Admin
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200"
                style={{
                  background: isActive ? 'rgba(255, 107, 53, 0.15)' : 'transparent',
                  color: isActive ? '#FF6B35' : colors.textSecondary,
                  fontWeight: isActive ? '600' : '500',
                  fontSize: '0.875rem',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = colors.bgHover;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className="px-2 py-1 rounded-lg"
                    style={{
                      background: 'rgba(249, 168, 37, 0.1)',
                      color: '#F9A825',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      border: '1px solid rgba(249, 168, 37, 0.2)',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Theme Toggle & User Profile */}
        <div className="p-4 border-t" style={{ borderColor: colors.border }}>
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all mb-3"
            style={{
              color: colors.textSecondary,
              fontSize: '0.875rem',
              fontWeight: '500',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.bgHover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
            }}
          >
            {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
            <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>

          {/* User Profile */}
          <div
            className="flex items-center gap-3 mb-3 p-3 rounded-xl"
            style={{
              background: colors.bgElevated,
              border: `1px solid ${colors.border}`,
            }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              }}
            >
              <span className="font-bold text-white">AC</span>
            </div>
            <div className="flex-1">
              <p className="font-semibold" style={{ fontSize: '0.875rem', color: colors.textPrimary }}>
                Admin Corp
              </p>
              <p style={{ fontSize: '0.75rem', color: colors.textTertiary }}>Corporate Admin</p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogoutClick}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
            style={{
              color: colors.textSecondary,
              fontSize: '0.875rem',
              fontWeight: '500',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
              e.currentTarget.style.color = '#EF4444';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = colors.textSecondary;
            }}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header
          className="p-8 border-b"
          style={{
            borderColor: colors.border,
            background:
              theme === 'dark'
                ? 'radial-gradient(ellipse at top, rgba(255, 107, 53, 0.08) 0%, #000000 40%)'
                : 'radial-gradient(ellipse at top, rgba(255, 107, 53, 0.05) 0%, #FFFFFF 50%)',
          }}
        >
          {activeTab === 'dashboard' && (
            <>
              <h2
                className="font-bold mb-2"
                style={{ fontSize: '2rem', color: colors.textPrimary }}
              >
                Dashboard
              </h2>
              <p style={{ fontSize: '0.875rem', color: colors.textSecondary }}>
                Welcome back! Here's what's happening with your company bookings.
              </p>
            </>
          )}
        </header>

        <div className="p-8">
          {/* Conditional Screen Rendering */}
          {activeTab === 'approvals' && <EnhancedPendingApprovals />}
          {activeTab === 'users' && <CompanyUsers />}
          {activeTab === 'bookings' && <AllBookings />}
          {activeTab === 'invoices' && <Invoices />}
          {activeTab === 'reports' && <Reports />}
          {activeTab === 'settings' && <Settings />}

          {/* Dashboard Content */}
          {activeTab === 'dashboard' && (
            <>
              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Pending Approvals Card */}
                <KPICard
                  title="Pending Approvals"
                  value="12"
                  subtitle="Require your attention"
                  icon={<Bell size={20} style={{ color: '#F9A825' }} />}
                  borderColor="#F9A825"
                  theme={theme}
                  colors={colors}
                />

                {/* Active Users Card */}
                <KPICard
                  title="Active Users"
                  value="248"
                  subtitle={
                    <span className="flex items-center gap-1" style={{ color: '#22C55E' }}>
                      <TrendingUp size={14} />
                      +12% from last month
                    </span>
                  }
                  icon={<Users size={20} style={{ color: '#22C55E' }} />}
                  borderColor="#22C55E"
                  theme={theme}
                  colors={colors}
                />

                {/* Bookings Card */}
                <KPICard
                  title="Bookings This Month"
                  value="87"
                  subtitle="Across all venues"
                  icon={<Calendar size={20} style={{ color: '#3B82F6' }} />}
                  borderColor="#3B82F6"
                  theme={theme}
                  colors={colors}
                />

                {/* Invoice Card */}
                <KPICard
                  title="Invoice Status"
                  value="AED 12,000"
                  subtitle={
                    <span
                      className="inline-block px-3 py-1 rounded-lg"
                      style={{
                        background: 'rgba(249, 168, 37, 0.1)',
                        color: '#F9A825',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        border: '1px solid rgba(249, 168, 37, 0.2)',
                      }}
                    >
                      Pending Payment
                    </span>
                  }
                  icon={<FileText size={20} style={{ color: '#FF6B35' }} />}
                  borderColor="#FF6B35"
                  theme={theme}
                  colors={colors}
                  valueSize="1.5rem"
                />
              </div>

              {/* Charts and Approvals Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Bookings Trend Chart */}
                <div
                  className="relative"
                  style={{
                    background: colors.bgElevated,
                    border: `1px solid ${colors.border}`,
                    borderRadius: '16px',
                    padding: '24px',
                    boxShadow:
                      theme === 'dark'
                        ? '0 4px 16px rgba(0, 0, 0, 0.8)'
                        : '0 2px 8px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                    style={{
                      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
                      opacity: 0.8,
                    }}
                  />
                  <h3
                    className="font-bold mb-6"
                    style={{ fontSize: '1.25rem', color: colors.textPrimary }}
                  >
                    This Week's Trend
                  </h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={bookingsTrendData}>
                      <defs>
                        <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#FF6B35" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={colors.border} />
                      <XAxis
                        dataKey="day"
                        stroke={colors.textSecondary}
                        style={{ fontSize: '0.75rem' }}
                      />
                      <YAxis stroke={colors.textSecondary} style={{ fontSize: '0.75rem' }} />
                      <Tooltip
                        contentStyle={{
                          background: colors.bgElevated,
                          border: `1px solid ${colors.border}`,
                          borderRadius: '8px',
                          color: colors.textPrimary,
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

                {/* Quick Stats */}
                <div
                  className="relative"
                  style={{
                    background: colors.bgElevated,
                    border: `1px solid ${colors.border}`,
                    borderRadius: '16px',
                    padding: '24px',
                    boxShadow:
                      theme === 'dark'
                        ? '0 4px 16px rgba(0, 0, 0, 0.8)'
                        : '0 2px 8px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                    style={{
                      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
                      opacity: 0.8,
                    }}
                  />
                  <h3
                    className="font-bold mb-6"
                    style={{ fontSize: '1.25rem', color: colors.textPrimary }}
                  >
                    Quick Stats
                  </h3>
                  <div className="space-y-4">
                    <StatRow
                      label="Total Bookings (All Time)"
                      value="1,247"
                      colors={colors}
                      theme={theme}
                    />
                    <StatRow
                      label="Average Bookings/Day"
                      value="18"
                      colors={colors}
                      theme={theme}
                    />
                    <StatRow
                      label="Most Popular Sport"
                      value="Tennis"
                      colors={colors}
                      theme={theme}
                    />
                    <StatRow
                      label="Most Active Venue"
                      value="Dubai Sports City"
                      colors={colors}
                      theme={theme}
                    />
                    <StatRow
                      label="Peak Booking Time"
                      value="6:00 PM - 8:00 PM"
                      colors={colors}
                      theme={theme}
                    />
                  </div>
                </div>
              </div>

              {/* Pending Approvals List */}
              <div
                className="relative"
                style={{
                  background: colors.bgElevated,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '16px',
                  padding: '24px',
                  boxShadow:
                    theme === 'dark'
                      ? '0 4px 16px rgba(0, 0, 0, 0.8)'
                      : '0 2px 8px rgba(0, 0, 0, 0.06)',
                }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
                    opacity: 0.8,
                  }}
                />

                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3
                      className="font-bold mb-1"
                      style={{ fontSize: '1.25rem', color: colors.textPrimary }}
                    >
                      Recent Pending Approvals
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: colors.textSecondary }}>
                      Latest booking requests awaiting your approval
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('approvals')}
                    className="px-4 py-2 rounded-xl transition-all"
                    style={{
                      background: 'rgba(255, 107, 53, 0.1)',
                      color: '#FF6B35',
                      border: '1px solid rgba(255, 107, 53, 0.2)',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 107, 53, 0.15)';
                      e.currentTarget.style.borderColor = 'rgba(255, 107, 53, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 107, 53, 0.1)';
                      e.currentTarget.style.borderColor = 'rgba(255, 107, 53, 0.2)';
                    }}
                  >
                    View All
                  </button>
                </div>

                <div className="space-y-4">
                  {pendingApprovals.map((approval) => (
                    <ApprovalCard
                      key={approval.id}
                      approval={approval}
                      colors={colors}
                      theme={theme}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Logout Modal */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogoutConfirm}
      />
    </div>
  );
}

// Helper Components
function KPICard({
  title,
  value,
  subtitle,
  icon,
  borderColor,
  theme,
  colors,
  valueSize = '2rem',
}: any) {
  return (
    <div
      className="relative transition-all duration-300 cursor-pointer"
      style={{
        background: colors.bgElevated,
        border: `1px solid ${colors.border}`,
        borderLeft: `4px solid ${borderColor}`,
        borderRadius: '12px',
        padding: '24px',
        boxShadow:
          theme === 'dark' ? '0 2px 8px rgba(0, 0, 0, 0.4)' : '0 2px 8px rgba(0, 0, 0, 0.06)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          theme === 'dark' ? '0 4px 16px rgba(0, 0, 0, 0.6)' : '0 4px 16px rgba(0, 0, 0, 0.1)';
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.borderLeftWidth = '6px';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          theme === 'dark' ? '0 2px 8px rgba(0, 0, 0, 0.4)' : '0 2px 8px rgba(0, 0, 0, 0.06)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderLeftWidth = '4px';
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <p style={{ fontSize: '0.875rem', color: colors.textSecondary, fontWeight: '500' }}>
          {title}
        </p>
        {icon}
      </div>
      <p className="font-bold" style={{ fontSize: valueSize, color: colors.textPrimary }}>
        {value}
      </p>
      <div className="mt-2" style={{ fontSize: '0.75rem', color: colors.textTertiary }}>
        {subtitle}
      </div>
    </div>
  );
}

function StatRow({ label, value, colors, theme }: any) {
  return (
    <div
      className="flex items-center justify-between p-4 rounded-xl"
      style={{
        background: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
        border: `1px solid ${colors.border}`,
      }}
    >
      <p style={{ fontSize: '0.875rem', color: colors.textSecondary }}>{label}</p>
      <p className="font-semibold" style={{ fontSize: '0.875rem', color: colors.textPrimary }}>
        {value}
      </p>
    </div>
  );
}

function ApprovalCard({ approval, colors, theme }: any) {
  return (
    <div
      className="flex items-center justify-between p-4 rounded-xl transition-all"
      style={{
        background: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
        border: `1px solid ${colors.border}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background =
          theme === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)';
        e.currentTarget.style.borderColor = colors.borderHover;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background =
          theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)';
        e.currentTarget.style.borderColor = colors.border;
      }}
    >
      <div className="flex items-center gap-4 flex-1">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
          }}
        >
          <span className="font-bold text-white">
            {approval.userName
              .split(' ')
              .map((n: string) => n[0])
              .join('')}
          </span>
        </div>
        <div className="flex-1">
          <p className="font-semibold mb-1" style={{ fontSize: '0.875rem', color: colors.textPrimary }}>
            {approval.userName}
          </p>
          <p style={{ fontSize: '0.875rem', color: colors.textSecondary }}>
            {approval.requestType}
          </p>
          <p className="mt-1" style={{ fontSize: '0.75rem', color: colors.textTertiary }}>
            {approval.venue} • {approval.date}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          className="p-2 rounded-lg transition-all"
          style={{
            background: 'rgba(34, 197, 94, 0.1)',
            border: '1px solid rgba(34, 197, 94, 0.2)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(34, 197, 94, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(34, 197, 94, 0.1)';
          }}
        >
          <Check size={18} style={{ color: '#22C55E' }} />
        </button>
        <button
          className="p-2 rounded-lg transition-all"
          style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
          }}
        >
          <X size={18} style={{ color: '#EF4444' }} />
        </button>
      </div>
    </div>
  );
}
