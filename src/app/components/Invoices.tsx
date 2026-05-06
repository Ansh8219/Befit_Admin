import { Download, FileText } from 'lucide-react';

interface Invoice {
  id: string;
  month: string;
  approvedUsers: number;
  ratePerUser: number;
  subscriptionTotal: number;
  tournamentFees: number;
  grandTotal: number;
  paymentStatus: 'paid' | 'pending' | 'overdue';
}

export default function Invoices() {
  const invoices: Invoice[] = [
    {
      id: '1',
      month: 'May 2026',
      approvedUsers: 248,
      ratePerUser: 500,
      subscriptionTotal: 124000,
      tournamentFees: 15000,
      grandTotal: 139000,
      paymentStatus: 'pending',
    },
    {
      id: '2',
      month: 'April 2026',
      approvedUsers: 235,
      ratePerUser: 500,
      subscriptionTotal: 117500,
      tournamentFees: 0,
      grandTotal: 117500,
      paymentStatus: 'paid',
    },
    {
      id: '3',
      month: 'March 2026',
      approvedUsers: 220,
      ratePerUser: 500,
      subscriptionTotal: 110000,
      tournamentFees: 15000,
      grandTotal: 125000,
      paymentStatus: 'paid',
    },
    {
      id: '4',
      month: 'February 2026',
      approvedUsers: 198,
      ratePerUser: 500,
      subscriptionTotal: 99000,
      tournamentFees: 0,
      grandTotal: 99000,
      paymentStatus: 'paid',
    },
  ];

  const handleDownloadPDF = (invoiceId: string) => {
    console.log(`Downloading PDF for invoice ${invoiceId}`);
  };

  const handleDownloadCSV = (invoiceId: string) => {
    console.log(`Downloading CSV for invoice ${invoiceId}`);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-white font-bold mb-2" style={{ fontSize: '2rem' }}>
          Invoices
        </h2>
        <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
          Monthly invoices for your company's BE.FIT subscription and tournament fees
        </p>
      </div>

      {/* Invoice Cards */}
      <div className="space-y-6">
        {invoices.map((invoice) => (
          <div
            key={invoice.id}
            className="relative transition-all duration-300"
            style={{
              background: '#0A0A0A',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.8)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(255, 107, 53, 0.2), 0 0 60px rgba(255, 107, 53, 0.08)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.8)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {/* Top gradient border */}
            <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              opacity: 0.8,
            }} />

            {/* Header */}
            <div className="flex items-start justify-between mb-6 pb-6 border-b" style={{
              borderColor: 'rgba(255, 255, 255, 0.08)',
            }}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{
                  background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
                }}>
                  <FileText size={28} style={{ color: '#FFFFFF' }} />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1" style={{ fontSize: '1.5rem' }}>
                    {invoice.month}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
                    Invoice #{invoice.id.padStart(4, '0')}
                  </p>
                </div>
              </div>
              <span className="px-4 py-2 rounded-lg" style={{
                background: invoice.paymentStatus === 'paid'
                  ? 'rgba(34, 197, 94, 0.1)'
                  : invoice.paymentStatus === 'pending'
                  ? 'rgba(249, 168, 37, 0.1)'
                  : 'rgba(239, 68, 68, 0.1)',
                color: invoice.paymentStatus === 'paid'
                  ? '#22C55E'
                  : invoice.paymentStatus === 'pending'
                  ? '#F9A825'
                  : '#EF4444',
                border: `1px solid ${invoice.paymentStatus === 'paid'
                  ? 'rgba(34, 197, 94, 0.2)'
                  : invoice.paymentStatus === 'pending'
                  ? 'rgba(249, 168, 37, 0.2)'
                  : 'rgba(239, 68, 68, 0.2)'}`,
                fontSize: '0.875rem',
                fontWeight: '600',
                textTransform: 'capitalize',
              }}>
                {invoice.paymentStatus}
              </span>
            </div>

            {/* Invoice Details */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              {/* Left Column */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl" style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}>
                  <p style={{ fontSize: '0.75rem', color: '#7A7A7A', marginBottom: '8px' }}>
                    Approved Users
                  </p>
                  <p className="text-white font-bold" style={{ fontSize: '1.5rem' }}>
                    {invoice.approvedUsers}
                  </p>
                </div>

                <div className="p-4 rounded-xl" style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}>
                  <p style={{ fontSize: '0.75rem', color: '#7A7A7A', marginBottom: '8px' }}>
                    Rate per User
                  </p>
                  <p className="text-white font-bold" style={{ fontSize: '1.5rem' }}>
                    AED {invoice.ratePerUser.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl" style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}>
                  <p style={{ fontSize: '0.75rem', color: '#7A7A7A', marginBottom: '8px' }}>
                    Subscription Total
                  </p>
                  <p className="text-white font-bold" style={{ fontSize: '1.5rem' }}>
                    AED {invoice.subscriptionTotal.toLocaleString()}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: '#B8B8B8', marginTop: '4px' }}>
                    {invoice.approvedUsers} × AED {invoice.ratePerUser}
                  </p>
                </div>

                {invoice.tournamentFees > 0 && (
                  <div className="p-4 rounded-xl" style={{
                    background: 'rgba(255, 107, 53, 0.05)',
                    border: '1px solid rgba(255, 107, 53, 0.2)',
                  }}>
                    <p style={{ fontSize: '0.75rem', color: '#FF6B35', marginBottom: '8px', fontWeight: '600' }}>
                      Tournament Fees
                    </p>
                    <p className="font-bold" style={{ fontSize: '1.5rem', color: '#FF6B35' }}>
                      AED {invoice.tournamentFees.toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Grand Total */}
            <div className="p-6 rounded-xl mb-6" style={{
              background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.08) 0%, rgba(255, 133, 85, 0.03) 100%)',
              border: '1px solid rgba(255, 107, 53, 0.2)',
            }}>
              <div className="flex items-center justify-between">
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#B8B8B8', marginBottom: '8px' }}>
                    Grand Total
                  </p>
                  <p className="font-bold" style={{ fontSize: '2.5rem', color: '#FF6B35' }}>
                    AED {invoice.grandTotal.toLocaleString()}
                  </p>
                </div>
                {invoice.paymentStatus === 'pending' && (
                  <div className="text-right">
                    <p style={{ fontSize: '0.75rem', color: '#7A7A7A', marginBottom: '4px' }}>
                      Payment Due
                    </p>
                    <p style={{ fontSize: '0.875rem', color: '#F9A825', fontWeight: '600' }}>
                      Within 30 days
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleDownloadPDF(invoice.id)}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition-all"
                style={{
                  background: 'transparent',
                  color: '#FF6B35',
                  border: '1px solid rgba(255, 107, 53, 0.3)',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 107, 53, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(255, 107, 53, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(255, 107, 53, 0.3)';
                }}
              >
                <Download size={18} />
                Download PDF
              </button>
              <button
                onClick={() => handleDownloadCSV(invoice.id)}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition-all"
                style={{
                  background: 'transparent',
                  color: '#B8B8B8',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                  e.currentTarget.style.color = '#B8B8B8';
                }}
              >
                <Download size={18} />
                Download CSV
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No create/edit note */}
      <div className="mt-8 p-4 rounded-xl text-center" style={{
        background: 'rgba(59, 130, 246, 0.05)',
        border: '1px solid rgba(59, 130, 246, 0.1)',
      }}>
        <p style={{ fontSize: '0.875rem', color: '#3B82F6' }}>
          Invoices are automatically generated monthly. Contact support for billing inquiries.
        </p>
      </div>
    </div>
  );
}
