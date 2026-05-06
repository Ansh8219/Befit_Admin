import { useState } from 'react';
import { Search, Eye, ChevronDown } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  status: 'approved' | 'pending';
  joinDate: string;
  totalBookings: number;
}

export default function CompanyUsers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'approved'>('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const users: User[] = [
    {
      id: '1',
      name: 'Ahmed Hassan',
      email: 'ahmed.hassan@company.com',
      status: 'approved',
      joinDate: 'Jan 15, 2026',
      totalBookings: 24,
    },
    {
      id: '2',
      name: 'Sarah Mohammed',
      email: 'sarah.mohammed@company.com',
      status: 'approved',
      joinDate: 'Feb 3, 2026',
      totalBookings: 18,
    },
    {
      id: '3',
      name: 'Omar Ali',
      email: 'omar.ali@company.com',
      status: 'approved',
      joinDate: 'Feb 20, 2026',
      totalBookings: 15,
    },
    {
      id: '4',
      name: 'Fatima Abdullah',
      email: 'fatima.abdullah@company.com',
      status: 'approved',
      joinDate: 'Mar 5, 2026',
      totalBookings: 12,
    },
    {
      id: '5',
      name: 'Khalid Ibrahim',
      email: 'khalid.ibrahim@company.com',
      status: 'approved',
      joinDate: 'Mar 18, 2026',
      totalBookings: 9,
    },
    {
      id: '6',
      name: 'Layla Ahmed',
      email: 'layla.ahmed@company.com',
      status: 'approved',
      joinDate: 'Apr 2, 2026',
      totalBookings: 7,
    },
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-white font-bold" style={{ fontSize: '2rem' }}>
              Company Users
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
            View all users from your company - read-only access
          </p>
        </div>
        <div className="px-4 py-2 rounded-xl" style={{
          background: '#0A0A0A',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}>
          <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#FFFFFF' }}>
            {filteredUsers.length} Users
          </span>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex items-center gap-4 mb-6">
        {/* Search */}
        <div className="flex-1 relative">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#B8B8B8' }} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl transition-all"
            style={{
              background: '#0A0A0A',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#FFFFFF',
              fontSize: '0.875rem',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#FF6B35';
              e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.15)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'approved')}
            className="appearance-none pl-4 pr-10 py-3 rounded-xl transition-all cursor-pointer"
            style={{
              background: '#0A0A0A',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#FFFFFF',
              fontSize: '0.875rem',
              fontWeight: '500',
            }}
          >
            <option value="all">All Status</option>
            <option value="approved">Approved</option>
          </select>
          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#B8B8B8' }} />
        </div>
      </div>

      {/* User List */}
      <div className="space-y-3">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between p-4 rounded-xl transition-all cursor-pointer"
            style={{
              background: '#0A0A0A',
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}
            onClick={() => setSelectedUser(user)}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
              e.currentTarget.style.borderColor = 'rgba(255, 107, 53, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#0A0A0A';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
            }}
          >
            <div className="flex items-center gap-4 flex-1">
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
                background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              }}>
                <span className="font-bold text-white">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>

              {/* User Info */}
              <div className="flex-1">
                <p className="text-white font-semibold mb-1" style={{ fontSize: '0.875rem' }}>
                  {user.name}
                </p>
                <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
                  {user.email}
                </p>
              </div>

              {/* Status Badge */}
              <span className="px-3 py-1 rounded-lg" style={{
                background: 'rgba(34, 197, 94, 0.1)',
                color: '#22C55E',
                border: '1px solid rgba(34, 197, 94, 0.2)',
                fontSize: '0.75rem',
                fontWeight: '600',
              }}>
                Approved
              </span>

              {/* Join Date */}
              <div className="text-right min-w-[120px]">
                <p style={{ fontSize: '0.75rem', color: '#7A7A7A' }}>
                  Joined
                </p>
                <p style={{ fontSize: '0.875rem', color: '#B8B8B8', fontWeight: '500' }}>
                  {user.joinDate}
                </p>
              </div>

              {/* View Icon */}
              <button className="p-2 rounded-lg transition-all" style={{
                background: 'rgba(255, 107, 53, 0.1)',
                border: '1px solid rgba(255, 107, 53, 0.2)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 107, 53, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 107, 53, 0.1)';
              }}>
                <Eye size={18} style={{ color: '#FF6B35' }} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(8px)',
        }}
        onClick={() => setSelectedUser(null)}>
          <div className="relative w-full max-w-2xl" style={{
            background: '#0A0A0A',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            padding: '32px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.8)',
          }}
          onClick={(e) => e.stopPropagation()}>
            {/* Top gradient border */}
            <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              opacity: 0.8,
            }} />

            {/* Header */}
            <div className="flex items-start gap-4 mb-6 pb-6 border-b" style={{
              borderColor: 'rgba(255, 255, 255, 0.08)',
            }}>
              <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{
                background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              }}>
                <span className="font-bold text-white" style={{ fontSize: '1.5rem' }}>
                  {selectedUser.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold mb-1" style={{ fontSize: '1.5rem' }}>
                  {selectedUser.name}
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
                  {selectedUser.email}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="px-3 py-1 rounded-lg" style={{
                    background: 'rgba(34, 197, 94, 0.1)',
                    color: '#22C55E',
                    border: '1px solid rgba(34, 197, 94, 0.2)',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                  }}>
                    Approved
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#7A7A7A' }}>
                    Joined {selectedUser.joinDate}
                  </span>
                </div>
              </div>
            </div>

            {/* Booking History */}
            <div>
              <h4 className="text-white font-semibold mb-4" style={{ fontSize: '1.125rem' }}>
                Booking History (Read Only)
              </h4>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl" style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}>
                  <p style={{ fontSize: '0.75rem', color: '#7A7A7A', marginBottom: '4px' }}>
                    Total Bookings
                  </p>
                  <p className="text-white font-bold" style={{ fontSize: '1.5rem' }}>
                    {selectedUser.totalBookings}
                  </p>
                </div>
                <div className="p-4 rounded-xl" style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}>
                  <p style={{ fontSize: '0.75rem', color: '#7A7A7A', marginBottom: '4px' }}>
                    This Month
                  </p>
                  <p className="text-white font-bold" style={{ fontSize: '1.5rem' }}>
                    {Math.floor(selectedUser.totalBookings / 4)}
                  </p>
                </div>
              </div>

              <p className="text-center py-8" style={{ fontSize: '0.875rem', color: '#7A7A7A' }}>
                Detailed booking history view only - no edit actions available
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setSelectedUser(null)}
              className="w-full py-3 rounded-xl transition-all"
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
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
