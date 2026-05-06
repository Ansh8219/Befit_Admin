import { useState } from 'react';
import { CheckCircle, ChevronDown } from 'lucide-react';

interface ApprovalRequest {
  id: string;
  userName: string;
  email: string;
  dateRequested: string;
  requestType: string;
  venue: string;
  status: 'pending' | 'approved' | 'rejected';
}

export default function PendingApprovals() {
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [requests, setRequests] = useState<ApprovalRequest[]>([
    {
      id: '1',
      userName: 'Ahmed Hassan',
      email: 'ahmed.hassan@company.com',
      dateRequested: 'May 6, 2026 - 10:30 AM',
      requestType: 'Tennis Court Booking',
      venue: 'Dubai Sports City',
      status: 'pending',
    },
    {
      id: '2',
      userName: 'Sarah Mohammed',
      email: 'sarah.mohammed@company.com',
      dateRequested: 'May 6, 2026 - 9:15 AM',
      requestType: 'Basketball Court Booking',
      venue: 'JBR Sports Arena',
      status: 'pending',
    },
    {
      id: '3',
      userName: 'Omar Ali',
      email: 'omar.ali@company.com',
      dateRequested: 'May 5, 2026 - 4:45 PM',
      requestType: 'Football Field Booking',
      venue: 'Dubai Sports City',
      status: 'pending',
    },
    {
      id: '4',
      userName: 'Fatima Abdullah',
      email: 'fatima.abdullah@company.com',
      dateRequested: 'May 5, 2026 - 2:20 PM',
      requestType: 'Badminton Court Booking',
      venue: 'City Sports Complex',
      status: 'pending',
    },
  ]);

  const handleApprove = (id: string) => {
    setRequests(requests.map(req =>
      req.id === id ? { ...req, status: 'approved' as const } : req
    ));
  };

  const handleReject = (id: string) => {
    setRequests(requests.map(req =>
      req.id === id ? { ...req, status: 'rejected' as const } : req
    ));
  };

  const sortedRequests = [...requests].sort((a, b) => {
    const dateA = new Date(a.dateRequested).getTime();
    const dateB = new Date(b.dateRequested).getTime();
    return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
  });

  const pendingCount = requests.filter(r => r.status === 'pending').length;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-white font-bold mb-2" style={{ fontSize: '2rem' }}>
          Pending Approvals
        </h2>
        <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
          Review and approve booking requests from your company users
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>Sort by:</span>
          <div className="relative">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
              className="appearance-none pl-4 pr-10 py-2 rounded-xl transition-all cursor-pointer"
              style={{
                background: '#0A0A0A',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: '#FFFFFF',
                fontSize: '0.875rem',
                fontWeight: '500',
              }}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#B8B8B8' }} />
          </div>
        </div>
        <div className="px-4 py-2 rounded-xl" style={{
          background: 'rgba(249, 168, 37, 0.1)',
          border: '1px solid rgba(249, 168, 37, 0.2)',
        }}>
          <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#F9A825' }}>
            {pendingCount} Pending
          </span>
        </div>
      </div>

      {/* Empty State */}
      {pendingCount === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 rounded-2xl" style={{
          background: '#0A0A0A',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4" style={{
            background: 'rgba(34, 197, 94, 0.1)',
            border: '2px solid rgba(34, 197, 94, 0.2)',
          }}>
            <CheckCircle size={40} style={{ color: '#22C55E' }} />
          </div>
          <p className="text-white font-semibold mb-2" style={{ fontSize: '1.25rem' }}>
            No pending approvals — you're all caught up!
          </p>
          <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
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
                background: request.status !== 'pending' ? 'rgba(255, 255, 255, 0.02)' : '#0A0A0A',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
                opacity: request.status !== 'pending' ? 0.6 : 1,
              }}
            >
              {/* Top gradient border - only for pending */}
              {request.status === 'pending' && (
                <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{
                  background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
                  opacity: 0.8,
                }} />
              )}

              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0" style={{
                  background: request.status === 'pending'
                    ? 'linear-gradient(135deg, #F9A825 0%, #FBC02D 100%)'
                    : 'rgba(160, 160, 160, 0.2)',
                }}>
                  <span className="font-bold text-white" style={{ fontSize: '1.25rem' }}>
                    {request.userName.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold mb-1" style={{
                        fontSize: '1.125rem',
                        color: request.status !== 'pending' ? '#7A7A7A' : '#FFFFFF',
                      }}>
                        {request.userName}
                      </h3>
                      <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
                        {request.email}
                      </p>
                    </div>
                    {request.status !== 'pending' && (
                      <span className="px-3 py-1 rounded-lg" style={{
                        background: request.status === 'approved'
                          ? 'rgba(34, 197, 94, 0.1)'
                          : 'rgba(239, 68, 68, 0.1)',
                        color: request.status === 'approved' ? '#22C55E' : '#EF4444',
                        border: `1px solid ${request.status === 'approved'
                          ? 'rgba(34, 197, 94, 0.2)'
                          : 'rgba(239, 68, 68, 0.2)'}`,
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        textTransform: 'capitalize',
                      }}>
                        {request.status}
                      </span>
                    )}
                  </div>

                  <div className="mb-4 p-3 rounded-xl" style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                  }}>
                    <p className="mb-1" style={{
                      fontSize: '0.875rem',
                      color: request.status !== 'pending' ? '#7A7A7A' : '#FFFFFF',
                      fontWeight: '500',
                    }}>
                      {request.requestType}
                    </p>
                    <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
                      {request.venue}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <p style={{ fontSize: '0.75rem', color: '#7A7A7A' }}>
                      Requested {request.dateRequested}
                    </p>

                    {request.status === 'pending' && (
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleApprove(request.id)}
                          className="px-6 py-2 rounded-xl transition-all"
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
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(request.id)}
                          className="px-6 py-2 rounded-xl transition-all"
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
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
