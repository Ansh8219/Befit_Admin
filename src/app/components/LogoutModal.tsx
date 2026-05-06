import { LogOut, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function LogoutModal({ isOpen, onClose, onConfirm }: LogoutModalProps) {
  const { colors } = useTheme();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      style={{
        background: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(8px)',
      }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md"
        style={{
          background: colors.bgElevated,
          border: `1px solid ${colors.border}`,
          borderRadius: '16px',
          padding: '32px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.8)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top gradient border */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
          style={{
            background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
            opacity: 0.8,
          }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg transition-all"
          style={{
            color: colors.textSecondary,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = colors.bgHover;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          <X size={20} />
        </button>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(255, 107, 53, 0.1)',
              border: '2px solid rgba(255, 107, 53, 0.2)',
            }}
          >
            <LogOut size={40} style={{ color: '#FF6B35' }} />
          </div>
        </div>

        {/* Content */}
        <h3
          className="text-center font-bold mb-3"
          style={{ fontSize: '1.5rem', color: colors.textPrimary }}
        >
          Confirm Logout
        </h3>
        <p
          className="text-center mb-8"
          style={{ fontSize: '0.875rem', color: colors.textSecondary }}
        >
          Are you sure you want to logout from your Corporate Admin account?
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl transition-all"
            style={{
              background: 'transparent',
              color: colors.textSecondary,
              border: `1px solid ${colors.border}`,
              fontSize: '0.875rem',
              fontWeight: '600',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.bgHover;
              e.currentTarget.style.borderColor = colors.borderHover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = colors.border;
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-xl transition-all"
            style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              color: '#FFFFFF',
              fontSize: '0.875rem',
              fontWeight: '600',
              boxShadow: '0 4px 20px rgba(255, 107, 53, 0.25)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow =
                '0 6px 24px rgba(255, 107, 53, 0.4), 0 0 40px rgba(255, 107, 53, 0.2)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(255, 107, 53, 0.25)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Yes, Logout
          </button>
        </div>
      </div>
    </div>
  );
}
