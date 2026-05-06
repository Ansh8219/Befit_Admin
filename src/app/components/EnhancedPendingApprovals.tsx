import { useState } from 'react';
import { CheckCircle, ChevronDown, Check, X, Calendar, MapPin, Clock, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ApprovalRequest {
  id: string;
  userName: string;
  email: string;
  dateRequested: string;
  requestType: string;
  venue: string;
  bookingDate: string;
  bookingTime: string;
  status: 'pending' | 'approved' | 'rejected';
}

export default function EnhancedPendingApprovals() {
  const { theme, colors } = useTheme();
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [requests, setRequests] = useState<ApprovalRequest[]>([
    {
      id: '1',
      userName: 'Ahmed Hassan',
      email: 'ahmed.hassan@company.com',
      dateRequested: 'May 6, 2026 - 10:30 AM',
      requestType: 'Tennis Court Booking',
      venue: 'Dubai Sports City',
      bookingDate: 'May 8, 2026',
      bookingTime: '6:00 PM - 7:00 PM',
      status: 'pending',
    },
    {
      id: '2',
      userName: 'Sarah Mohammed',
      email: 'sarah.mohammed@company.com',
      dateRequested: 'May 6, 2026 - 9:15 AM',
      requestType: 'Basketball Court Booking',
      venue: 'JBR Sports Arena',
      bookingDate: 'May 9, 2026',
      bookingTime: '4:00 PM - 5:30 PM',
      status: 'pending',
    },
    {
      id: '3',
      userName: 'Omar Ali',
      email: 'omar.ali@company.com',
      dateRequested: 'May 5, 2026 - 4:45 PM',
      requestType: 'Football Field Booking',
      venue: 'Dubai Sports City',
      bookingDate: 'May 10, 2026',
      bookingTime: '7:00 PM - 9:00 PM',
      status: 'pending',
    },
    {
      id: '4',
      userName: 'Fatima Abdullah',
      email: 'fatima.abdullah@company.com',
      dateRequested: 'May 5, 2026 - 2:20 PM',
      requestType: 'Badminton Court Booking',
      venue: 'City Sports Complex',
      bookingDate: 'May 11, 2026',
      bookingTime: '3:00 PM - 4:00 PM',
      status: 'pending',
    },
    {
      id: '5',
      userName: 'Khalid Ibrahim',
      email: 'khalid.ibrahim@company.com',
      dateRequested: 'May 5, 2026 - 11:30 AM',
      requestType: 'Volleyball Court Booking',
      venue: 'Beach Sports Arena',
      bookingDate: 'May 12, 2026',
      bookingTime: '5:00 PM - 6:30 PM',
      status: 'pending',
    },
  ]);

  const handleApprove = (id: string) => {
    setRequests(
      requests.map((req) => (req.id === id ? { ...req, status: 'approved' as const } : req))
    );
  };

  const handleReject = (id: string) => {
    setRequests(
      requests.map((req) => (req.id === id ? { ...req, status: 'rejected' as const } : req))
    );
  };

  const sortedRequests = [...requests].sort((a, b) => {
    const dateA = new Date(a.dateRequested).getTime();
    const dateB = new Date(b.dateRequested).getTime();
    return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
  });

  const pendingCount = requests.filter((r) => r.status === 'pending').length;
  const approvedCount = requests.filter((r) => r.status === 'approved').length;
  const rejectedCount = requests.filter((r) => r.status === 'rejected').length;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="font-bold mb-2" style={{ fontSize: '2rem', color: colors.textPrimary }}>
          Pending Approvals
        </h2>
        <p style={{ fontSize: '0.875rem', color: colors.textSecondary }}>
          Review and approve booking requests from your company users
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div
          className="p-4 rounded-xl transition-all"
          style={{
            background: colors.bgElevated,
            border: `1px solid ${colors.border}`,
            borderLeft: '4px solid #F9A825',
          }}
        >
          <p style={{ fontSize: '0.75rem', color: colors.textTertiary, marginBottom: '4px' }}>
            Pending
          </p>
          <p className="font-bold" style={{ fontSize: '1.75rem', color: '#F9A825' }}>
            {pendingCount}
          </p>
        </div>
        <div
          className="p-4 rounded-xl transition-all"
          style={{
            background: colors.bgElevated,
            border: `1px solid ${colors.border}`,
            borderLeft: '4px solid #22C55E',
          }}
        >
          <p style={{ fontSize: '0.75rem', color: colors.textTertiary, marginBottom: '4px' }}>
            Approved
          </p>
          <p className="font-bold" style={{ fontSize: '1.75rem', color: '#22C55E' }}>
            {approvedCount}
          </p>
        </div>
        <div
          className="p-4 rounded-xl transition-all"
          style={{
            background: colors.bgElevated,
            border: `1px solid ${colors.border}`,
            borderLeft: '4px solid #EF4444',
          }}
        >
          <p style={{ fontSize: '0.75rem', color: colors.textTertiary, marginBottom: '4px' }}>
            Rejected
          </p>
          <p className="font-bold" style={{ fontSize: '1.75rem', color: '#EF4444' }}>
            {rejectedCount}
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span style={{ fontSize: '0.875rem', color: colors.textSecondary }}>Sort by:</span>
          <div className="relative">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
              className="appearance-none pl-4 pr-10 py-2 rounded-xl transition-all cursor-pointer"
              style={{
                background: colors.bgElevated,
                border: `1px solid ${colors.border}`,
                color: colors.textPrimary,
                fontSize: '0.875rem',
                fontWeight: '500',
              }}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
            <ChevronDown
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: colors.textSecondary }}
            />
          </div>
        </div>

        {pendingCount > 0 && (
          <div
            className="px-4 py-2 rounded-xl"
            style={{
              background: 'rgba(249, 168, 37, 0.1)',
              border: '1px solid rgba(249, 168, 37, 0.2)',
            }}
          >
            <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#F9A825' }}>
              {pendingCount} Awaiting Action
            </span>
          </div>
        )}
      </div>

      {/* Empty State */}
      {pendingCount === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 rounded-2xl"
          style={{
            background: colors.bgElevated,
            border: `1px solid ${colors.border}`,
          }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
            style={{
              background: 'rgba(34, 197, 94, 0.1)',
              border: '2px solid rgba(34, 197, 94, 0.2)',
            }}
          >
            <CheckCircle size={40} style={{ color: '#22C55E' }} />
          </div>
          <p className="font-semibold mb-2" style={{ fontSize: '1.25rem', color: colors.textPrimary }}>
            No pending approvals — you're all caught up!
          </p>
          <p style={{ fontSize: '0.875rem', color: colors.textSecondary }}>
            New booking requests will appear here
          </p>
        </div>
      ) : (
        /* Approval Cards */
        <div className="space-y-4">
          {sortedRequests.map((request) => (
            <div
              key={request.id}
              className="relative transition-all duration-300"
              style={{
                background: request.status !== 'pending' ? colors.bgSecondary : colors.bgElevated,
                border: `1px solid ${colors.border}`,
                borderRadius: '16px',
                padding: '24px',
                boxShadow:
                  theme === 'dark'
                    ? '0 2px 8px rgba(0, 0, 0, 0.4)'
                    : '0 2px 8px rgba(0, 0, 0, 0.06)',
                opacity: request.status !== 'pending' ? 0.6 : 1,
              }}
            >
              {/* Top gradient border - only for pending */}
              {request.status === 'pending' && (
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
                  }}
                />
              )}

              <div className="flex flex-col lg:flex-row gap-6">
                {/* Left Section - User Info */}
                <div className="flex items-start gap-4 flex-1">
                  {/* Avatar */}
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background:
                        request.status === 'pending'
                          ? 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)'
                          : 'rgba(160, 160, 160, 0.2)',
                      boxShadow: request.status === 'pending' ? '0 4px 12px rgba(255, 107, 53, 0.3)' : 'none',
                    }}
                  >
                    <span className="font-bold text-white" style={{ fontSize: '1.25rem' }}>
                      {request.userName
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </span>
                  </div>

                  {/* User Details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3
                          className="font-bold mb-1"
                          style={{
                            fontSize: '1.125rem',
                            color: request.status !== 'pending' ? colors.textTertiary : colors.textPrimary,
                          }}
                        >
                          {request.userName}
                        </h3>
                        <div className="flex items-center gap-2 mb-2">
                          <User size={14} style={{ color: colors.textTertiary }} />
                          <p style={{ fontSize: '0.875rem', color: colors.textSecondary }}>
                            {request.email}
                          </p>
                        </div>
                        <p style={{ fontSize: '0.75rem', color: colors.textTertiary }}>
                          Requested {request.dateRequested}
                        </p>
                      </div>

                      {/* Status Badge */}
                      {request.status !== 'pending' && (
                        <span
                          className="px-3 py-1 rounded-lg flex items-center gap-2"
                          style={{
                            background:
                              request.status === 'approved'
                                ? 'rgba(34, 197, 94, 0.1)'
                                : 'rgba(239, 68, 68, 0.1)',
                            color: request.status === 'approved' ? '#22C55E' : '#EF4444',
                            border: `1px solid ${
                              request.status === 'approved'
                                ? 'rgba(34, 197, 94, 0.2)'
                                : 'rgba(239, 68, 68, 0.2)'
                            }`,
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            textTransform: 'capitalize',
                          }}
                        >
                          {request.status === 'approved' ? (
                            <Check size={14} />
                          ) : (
                            <X size={14} />
                          )}
                          {request.status}
                        </span>
                      )}
                    </div>

                    {/* Booking Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div
                        className="p-3 rounded-lg"
                        style={{
                          background: theme === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)',
                          border: `1px solid ${colors.border}`,
                        }}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <div
                            className="w-6 h-6 rounded flex items-center justify-center"
                            style={{
                              background: 'rgba(255, 107, 53, 0.1)',
                            }}
                          >
                            <Calendar size={12} style={{ color: '#FF6B35' }} />
                          </div>
                          <p style={{ fontSize: '0.75rem', color: colors.textTertiary }}>
                            Booking
                          </p>
                        </div>
                        <p
                          className="font-semibold"
                          style={{
                            fontSize: '0.875rem',
                            color: request.status !== 'pending' ? colors.textTertiary : colors.textPrimary,
                          }}
                        >
                          {request.requestType}
                        </p>
                      </div>

                      <div
                        className="p-3 rounded-lg"
                        style={{
                          background: theme === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)',
                          border: `1px solid ${colors.border}`,
                        }}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <div
                            className="w-6 h-6 rounded flex items-center justify-center"
                            style={{
                              background: 'rgba(59, 130, 246, 0.1)',
                            }}
                          >
                            <MapPin size={12} style={{ color: '#3B82F6' }} />
                          </div>
                          <p style={{ fontSize: '0.75rem', color: colors.textTertiary }}>
                            Venue
                          </p>
                        </div>
                        <p
                          className="font-semibold"
                          style={{
                            fontSize: '0.875rem',
                            color: request.status !== 'pending' ? colors.textTertiary : colors.textPrimary,
                          }}
                        >
                          {request.venue}
                        </p>
                      </div>

                      <div
                        className="p-3 rounded-lg"
                        style={{
                          background: theme === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)',
                          border: `1px solid ${colors.border}`,
                        }}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <div
                            className="w-6 h-6 rounded flex items-center justify-center"
                            style={{
                              background: 'rgba(46, 125, 50, 0.1)',
                            }}
                          >
                            <Clock size={12} style={{ color: '#2E7D32' }} />
                          </div>
                          <p style={{ fontSize: '0.75rem', color: colors.textTertiary }}>
                            Schedule
                          </p>
                        </div>
                        <p
                          className="font-semibold"
                          style={{
                            fontSize: '0.75rem',
                            color: request.status !== 'pending' ? colors.textTertiary : colors.textPrimary,
                          }}
                        >
                          {request.bookingDate}
                        </p>
                        <p
                          style={{
                            fontSize: '0.75rem',
                            color: colors.textTertiary,
                          }}
                        >
                          {request.bookingTime}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Section - Action Buttons */}
                {request.status === 'pending' && (
                  <div className="flex lg:flex-col gap-3 lg:justify-center lg:min-w-[140px]">
                    <button
                      onClick={() => handleApprove(request.id)}
                      className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition-all"
                      style={{
                        background: 'linear-gradient(135deg, #22C55E 0%, #2E7D32 100%)',
                        color: '#FFFFFF',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        boxShadow: '0 2px 12px rgba(34, 197, 94, 0.25)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 4px 16px rgba(34, 197, 94, 0.4)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 2px 12px rgba(34, 197, 94, 0.25)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <Check size={18} />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(request.id)}
                      className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition-all"
                      style={{
                        background: 'transparent',
                        color: '#EF4444',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                        e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.5)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)';
                      }}
                    >
                      <X size={18} />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
