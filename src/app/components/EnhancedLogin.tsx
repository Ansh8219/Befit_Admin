import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function EnhancedLogin({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { theme, toggleTheme, colors } = useTheme();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative"
      style={{
        background:
          theme === 'dark'
            ? 'radial-gradient(ellipse at top, rgba(255, 107, 53, 0.08) 0%, #000000 40%)'
            : 'radial-gradient(ellipse at top, rgba(255, 107, 53, 0.05) 0%, #FFFFFF 50%)',
      }}
    >
      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        className="absolute top-8 right-8 p-3 rounded-full transition-all"
        style={{
          background: colors.bgElevated,
          border: `1px solid ${colors.border}`,
          color: colors.textPrimary,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = colors.bgHover;
          e.currentTarget.style.borderColor = colors.borderHover;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = colors.bgElevated;
          e.currentTarget.style.borderColor = colors.border;
        }}
      >
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div className="w-full max-w-md">
        {/* Logo/Brand Section */}
        <div className="text-center mb-8">
          <div
            className="inline-block px-6 py-2 rounded-full mb-4"
            style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              boxShadow: '0 4px 20px rgba(255, 107, 53, 0.25)',
            }}
          >
            <h1 className="font-extrabold text-white" style={{ fontSize: '1.5rem' }}>
              BE.FIT
            </h1>
          </div>
          <p
            className="font-semibold"
            style={{ fontSize: '1.25rem', color: colors.textPrimary }}
          >
            Company Admin Portal
          </p>
          <p style={{ fontSize: '0.875rem', color: colors.textSecondary, marginTop: '8px' }}>
            Manage your company bookings and users
          </p>
        </div>

        {/* Login Card */}
        <div
          className="relative"
          style={{
            background: colors.bgElevated,
            border: `1px solid ${colors.border}`,
            borderRadius: '16px',
            padding: '32px',
            boxShadow:
              theme === 'dark'
                ? '0 4px 16px rgba(0, 0, 0, 0.8)'
                : '0 2px 8px rgba(0, 0, 0, 0.06)',
          }}
        >
          {/* Top gradient border */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
            style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              opacity: 0.8,
            }}
          />

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label
                htmlFor="email"
                className="block mb-2"
                style={{
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: colors.textPrimary,
                }}
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@company.com"
                required
                className="w-full transition-all duration-200"
                style={{
                  background: colors.bgSecondary,
                  border: `1px solid ${colors.border}`,
                  color: colors.textPrimary,
                  padding: '14px 16px',
                  borderRadius: '12px',
                  fontSize: '0.875rem',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#FF6B35';
                  e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = colors.border;
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            {/* Password Input */}
            <div>
              <label
                htmlFor="password"
                className="block mb-2"
                style={{
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: colors.textPrimary,
                }}
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full transition-all duration-200"
                style={{
                  background: colors.bgSecondary,
                  border: `1px solid ${colors.border}`,
                  color: colors.textPrimary,
                  padding: '14px 16px',
                  borderRadius: '12px',
                  fontSize: '0.875rem',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#FF6B35';
                  e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = colors.border;
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="mr-2"
                  style={{
                    width: '16px',
                    height: '16px',
                    accentColor: '#FF6B35',
                  }}
                />
                <span style={{ fontSize: '0.875rem', color: colors.textSecondary }}>
                  Remember me
                </span>
              </label>
              <button
                type="button"
                style={{
                  fontSize: '0.875rem',
                  color: '#FF6B35',
                  fontWeight: '500',
                }}
                className="hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
                color: '#FFFFFF',
                padding: '14px 24px',
                borderRadius: '12px',
                fontWeight: '600',
                fontSize: '0.875rem',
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
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'scale(0.98)';
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
            >
              Sign In to Dashboard
            </button>
          </form>

          {/* Footer Text */}
          <div className="mt-6 text-center">
            <p style={{ fontSize: '0.75rem', color: colors.textTertiary }}>
              Need help? Contact your system administrator
            </p>
          </div>
        </div>

        {/* Bottom Branding */}
        <div className="text-center mt-8">
          <p style={{ fontSize: '0.75rem', color: colors.textTertiary }}>
            Powered by <span style={{ color: '#FF6B35', fontWeight: '600' }}>MAULEE WORLD</span>
          </p>
        </div>
      </div>
    </div>
  );
}
