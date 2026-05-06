import { useState } from 'react';
import {
  LayoutDashboard,
  Bell,
  Users,
  Calendar,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Check,
  X,
  TrendingUp,
} from 'lucide-react';
import PendingApprovals from './PendingApprovals';
import CompanyUsers from './CompanyUsers';
import AllBookings from './AllBookings';
import Invoices from './Invoices';
import Reports from './Reports';

interface PendingApproval {
  id: string;
  userName: string;
  requestType: string;
  date: string;
  venue: string;
}

export default function CorporateDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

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

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'approvals', icon: Bell, label: 'Pending Approvals', badge: 12 },
    { id: 'users', icon: Users, label: 'Company Users' },
    { id: 'bookings', icon: Calendar, label: 'Bookings' },
    { id: 'invoices', icon: FileText, label: 'Invoices' },
    { id: 'reports', icon: BarChart3, label: 'Reports' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="flex h-screen" style={{ background: '#000000' }}>
      {/* Sidebar */}
      <aside className="flex flex-col" style={{
        width: '260px',
        background: '#000000',
        borderRight: '1px solid rgba(255, 255, 255, 0.08)',
      }}>
        {/* Logo */}
        <div className="p-6 border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
          <div className="inline-block px-4 py-2 rounded-lg" style={{
            background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
            boxShadow: '0 4px 20px rgba(255, 107, 53, 0.25)',
          }}>
            <h1 className="font-extrabold text-white" style={{ fontSize: '1.25rem' }}>BE.FIT</h1>
          </div>
          <p className="mt-2" style={{ fontSize: '0.75rem', color: '#7A7A7A' }}>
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
                  color: isActive ? '#FF6B35' : '#B8B8B8',
                  fontWeight: isActive ? '600' : '500',
                  fontSize: '0.875rem',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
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
                  <span className="px-2 py-1 rounded-lg" style={{
                    background: 'rgba(249, 168, 37, 0.1)',
                    color: '#F9A825',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    border: '1px solid rgba(249, 168, 37, 0.2)',
                  }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Profile & Logout */}
        <div className="p-4 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
          <div className="flex items-center gap-3 mb-3 p-3 rounded-xl" style={{
            background: '#0A0A0A',
            border: '1px solid rgba(255, 255, 255, 0.06)',
          }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
            }}>
              <span className="font-bold text-white">AC</span>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-white" style={{ fontSize: '0.875rem' }}>
                Admin Corp
              </p>
              <p style={{ fontSize: '0.75rem', color: '#7A7A7A' }}>
                Corporate Admin
              </p>
            </div>
          </div>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all" style={{
            color: '#B8B8B8',
            fontSize: '0.875rem',
            fontWeight: '500',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="p-8 border-b" style={{
          borderColor: 'rgba(255, 255, 255, 0.08)',
          background: 'radial-gradient(ellipse at top, rgba(255, 107, 53, 0.08) 0%, #000000 40%)',
        }}>
          {/* Dynamic header based on active tab */}
          {activeTab === 'dashboard' && (
            <>
              <h2 className="text-white font-bold mb-2" style={{ fontSize: '2rem' }}>
                Dashboard
              </h2>
              <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
                Welcome back! Here's what's happening with your company bookings.
              </p>
            </>
          )}
          {activeTab !== 'dashboard' && activeTab !== 'settings' && (
            <div className="h-0" />
          )}
        </header>

        <div className="p-8">
          {/* Conditional Screen Rendering */}
          {activeTab === 'approvals' && <PendingApprovals />}
          {activeTab === 'users' && <CompanyUsers />}
          {activeTab === 'bookings' && <AllBookings />}
          {activeTab === 'invoices' && <Invoices />}
          {activeTab === 'reports' && <Reports />}
          {activeTab === 'settings' && (
            <div className="text-center py-20">
              <Settings size={48} style={{ color: '#FF6B35', margin: '0 auto' }} />
              <p className="mt-4 text-white font-semibold" style={{ fontSize: '1.25rem' }}>
                Settings
              </p>
              <p style={{ fontSize: '0.875rem', color: '#B8B8B8', marginTop: '8px' }}>
                Settings panel coming soon
              </p>
            </div>
          )}

          {/* Dashboard Content */}
          {activeTab === 'dashboard' && (
            <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Pending Approvals Card */}
            <div className="relative transition-all duration-300" style={{
              background: '#0A0A0A',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              borderLeft: '4px solid #F9A825',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.6)';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderLeftWidth = '6px';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.4)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderLeftWidth = '4px';
            }}>
              <div className="flex items-center justify-between mb-2">
                <p style={{ fontSize: '0.875rem', color: '#B8B8B8', fontWeight: '500' }}>
                  Pending Approvals
                </p>
                <Bell size={20} style={{ color: '#F9A825' }} />
              </div>
              <p className="font-bold text-white" style={{ fontSize: '2rem' }}>12</p>
              <p className="mt-2" style={{ fontSize: '0.75rem', color: '#7A7A7A' }}>
                Require your attention
              </p>
            </div>

            {/* Active Users Card */}
            <div className="relative transition-all duration-300" style={{
              background: '#0A0A0A',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              borderLeft: '4px solid #22C55E',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.6)';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderLeftWidth = '6px';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.4)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderLeftWidth = '4px';
            }}>
              <div className="flex items-center justify-between mb-2">
                <p style={{ fontSize: '0.875rem', color: '#B8B8B8', fontWeight: '500' }}>
                  Active Users
                </p>
                <Users size={20} style={{ color: '#22C55E' }} />
              </div>
              <p className="font-bold text-white" style={{ fontSize: '2rem' }}>248</p>
              <p className="mt-2 flex items-center gap-1" style={{ fontSize: '0.75rem', color: '#22C55E' }}>
                <TrendingUp size={14} />
                +12% from last month
              </p>
            </div>

            {/* Bookings Card */}
            <div className="relative transition-all duration-300" style={{
              background: '#0A0A0A',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              borderLeft: '4px solid #3B82F6',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.6)';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderLeftWidth = '6px';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.4)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderLeftWidth = '4px';
            }}>
              <div className="flex items-center justify-between mb-2">
                <p style={{ fontSize: '0.875rem', color: '#B8B8B8', fontWeight: '500' }}>
                  Bookings This Month
                </p>
                <Calendar size={20} style={{ color: '#3B82F6' }} />
              </div>
              <p className="font-bold text-white" style={{ fontSize: '2rem' }}>87</p>
              <p className="mt-2" style={{ fontSize: '0.75rem', color: '#7A7A7A' }}>
                Across all venues
              </p>
            </div>

            {/* Invoice Card */}
            <div className="relative transition-all duration-300" style={{
              background: '#0A0A0A',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              borderLeft: '4px solid #FF6B35',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.6)';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderLeftWidth = '6px';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.4)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderLeftWidth = '4px';
            }}>
              <div className="flex items-center justify-between mb-2">
                <p style={{ fontSize: '0.875rem', color: '#B8B8B8', fontWeight: '500' }}>
                  Invoice Status
                </p>
                <FileText size={20} style={{ color: '#FF6B35' }} />
              </div>
              <p className="font-bold text-white" style={{ fontSize: '1.5rem' }}>AED 12,000</p>
              <span className="inline-block mt-2 px-3 py-1 rounded-lg" style={{
                background: 'rgba(249, 168, 37, 0.1)',
                color: '#F9A825',
                fontSize: '0.75rem',
                fontWeight: '600',
                border: '1px solid rgba(249, 168, 37, 0.2)',
              }}>
                Pending Payment
              </span>
            </div>
          </div>

          {/* Pending Approvals List */}
          <div className="relative" style={{
            background: '#0A0A0A',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.8)',
          }}>
            {/* Top gradient border */}
            <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              opacity: 0.8,
            }} />

            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-white font-bold mb-1" style={{ fontSize: '1.25rem' }}>
                  Recent Pending Approvals
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
                  Latest booking requests awaiting your approval
                </p>
              </div>
              <button
                onClick={() => setActiveTab('approvals')}
                className="px-4 py-2 rounded-xl transition-all" style={{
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
              }}>
                View All
              </button>
            </div>

            <div className="space-y-4">
              {pendingApprovals.map((approval) => (
                <div
                  key={approval.id}
                  className="flex items-center justify-between p-4 rounded-xl transition-all"
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                  }}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
                      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
                    }}>
                      <span className="font-bold text-white">{approval.userName.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold mb-1" style={{ fontSize: '0.875rem' }}>
                        {approval.userName}
                      </p>
                      <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
                        {approval.requestType}
                      </p>
                      <p className="mt-1" style={{ fontSize: '0.75rem', color: '#7A7A7A' }}>
                        {approval.venue} • {approval.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg transition-all" style={{
                      background: 'rgba(34, 197, 94, 0.1)',
                      border: '1px solid rgba(34, 197, 94, 0.2)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(34, 197, 94, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(34, 197, 94, 0.1)';
                    }}>
                      <Check size={18} style={{ color: '#22C55E' }} />
                    </button>
                    <button className="p-2 rounded-lg transition-all" style={{
                      background: 'rgba(239, 68, 68, 0.1)',
                      border: '1px solid rgba(239, 68, 68, 0.2)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                    }}>
                      <X size={18} style={{ color: '#EF4444' }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bookings Chart Placeholder */}
          <div className="mt-8 relative" style={{
            background: '#0A0A0A',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.8)',
          }}>
            {/* Top gradient border */}
            <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              opacity: 0.8,
            }} />

            <h3 className="text-white font-bold mb-4" style={{ fontSize: '1.25rem' }}>
              Bookings Trend
            </h3>
            <div className="h-64 flex items-center justify-center rounded-xl" style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}>
              <div className="text-center">
                <BarChart3 size={48} style={{ color: '#FF6B35', margin: '0 auto' }} />
                <p className="mt-4" style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
                  Booking trends chart will appear here
                </p>
              </div>
            </div>
          </div>
          </>
          )}
        </div>
      </main>
    </div>
  );
}
