import { Moon, Sun, User, Building2, Mail, Shield } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Settings() {
  const { theme, toggleTheme, colors } = useTheme();

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="font-bold mb-2" style={{ fontSize: '2rem', color: colors.textPrimary }}>
          Settings
        </h2>
        <p style={{ fontSize: '0.875rem', color: colors.textSecondary }}>
          Manage your account preferences and application settings
        </p>
      </div>

      <div className="space-y-6">
        {/* Theme Settings Card */}
        <div
          className="relative"
          style={{
            background: colors.bgElevated,
            border: `1px solid ${colors.border}`,
            borderRadius: '16px',
            padding: '24px',
            boxShadow: theme === 'dark' ? '0 4px 16px rgba(0, 0, 0, 0.8)' : '0 2px 8px rgba(0, 0, 0, 0.06)',
          }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
            style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              opacity: 0.8,
            }}
          />

          <h3 className="font-bold mb-4" style={{ fontSize: '1.25rem', color: colors.textPrimary }}>
            Appearance
          </h3>

          <div className="flex items-center justify-between p-4 rounded-xl" style={{
            background: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
            border: `1px solid ${colors.border}`,
          }}>
            <div className="flex items-center gap-3">
              {theme === 'dark' ? (
                <Moon size={24} style={{ color: '#FF6B35' }} />
              ) : (
                <Sun size={24} style={{ color: '#FF6B35' }} />
              )}
              <div>
                <p className="font-semibold mb-1" style={{ fontSize: '0.875rem', color: colors.textPrimary }}>
                  Theme Mode
                </p>
                <p style={{ fontSize: '0.75rem', color: colors.textSecondary }}>
                  {theme === 'dark' ? 'Dark mode is active' : 'Light mode is active'}
                </p>
              </div>
            </div>

            <button
              onClick={toggleTheme}
              className="relative rounded-full transition-all"
              style={{
                width: '60px',
                height: '32px',
                background: theme === 'dark' ? '#FF6B35' : '#E0E0E0',
              }}
            >
              <div
                className="absolute top-1 rounded-full transition-all"
                style={{
                  width: '24px',
                  height: '24px',
                  background: '#FFFFFF',
                  left: theme === 'dark' ? '32px' : '4px',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                }}
              />
            </button>
          </div>
        </div>

        {/* Account Information Card */}
        <div
          className="relative"
          style={{
            background: colors.bgElevated,
            border: `1px solid ${colors.border}`,
            borderRadius: '16px',
            padding: '24px',
            boxShadow: theme === 'dark' ? '0 4px 16px rgba(0, 0, 0, 0.8)' : '0 2px 8px rgba(0, 0, 0, 0.06)',
          }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
            style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              opacity: 0.8,
            }}
          />

          <h3 className="font-bold mb-4" style={{ fontSize: '1.25rem', color: colors.textPrimary }}>
            Account Information
          </h3>

          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl" style={{
              background: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
              border: `1px solid ${colors.border}`,
            }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
                background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              }}>
                <User size={24} style={{ color: '#FFFFFF' }} />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: colors.textTertiary, marginBottom: '4px' }}>
                  Admin Name
                </p>
                <p className="font-semibold" style={{ fontSize: '0.875rem', color: colors.textPrimary }}>
                  Corporate Admin
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl" style={{
              background: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
              border: `1px solid ${colors.border}`,
            }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
                background: 'rgba(59, 130, 246, 0.1)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
              }}>
                <Mail size={24} style={{ color: '#3B82F6' }} />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: colors.textTertiary, marginBottom: '4px' }}>
                  Email Address
                </p>
                <p className="font-semibold" style={{ fontSize: '0.875rem', color: colors.textPrimary }}>
                  admin@company.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl" style={{
              background: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
              border: `1px solid ${colors.border}`,
            }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
                background: 'rgba(46, 125, 50, 0.1)',
                border: '1px solid rgba(46, 125, 50, 0.2)',
              }}>
                <Building2 size={24} style={{ color: '#2E7D32' }} />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: colors.textTertiary, marginBottom: '4px' }}>
                  Company
                </p>
                <p className="font-semibold" style={{ fontSize: '0.875rem', color: colors.textPrimary }}>
                  Acme Corporation
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl" style={{
              background: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
              border: `1px solid ${colors.border}`,
            }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
                background: 'rgba(249, 168, 37, 0.1)',
                border: '1px solid rgba(249, 168, 37, 0.2)',
              }}>
                <Shield size={24} style={{ color: '#F9A825' }} />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: colors.textTertiary, marginBottom: '4px' }}>
                  Role
                </p>
                <p className="font-semibold" style={{ fontSize: '0.875rem', color: colors.textPrimary }}>
                  Corporate Administrator
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div
          className="relative"
          style={{
            background: colors.bgElevated,
            border: `1px solid ${colors.border}`,
            borderRadius: '16px',
            padding: '24px',
            boxShadow: theme === 'dark' ? '0 4px 16px rgba(0, 0, 0, 0.8)' : '0 2px 8px rgba(0, 0, 0, 0.06)',
          }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
            style={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
              opacity: 0.8,
            }}
          />

          <h3 className="font-bold mb-4" style={{ fontSize: '1.25rem', color: colors.textPrimary }}>
            Notifications
          </h3>

          <div className="space-y-3">
            {['Email notifications for new bookings', 'Approval request alerts', 'Monthly invoice reminders'].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-xl" style={{
                background: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
                border: `1px solid ${colors.border}`,
              }}>
                <p style={{ fontSize: '0.875rem', color: colors.textPrimary }}>
                  {item}
                </p>
                <button
                  className="relative rounded-full transition-all"
                  style={{
                    width: '48px',
                    height: '26px',
                    background: idx === 0 ? '#FF6B35' : '#E0E0E0',
                  }}
                >
                  <div
                    className="absolute top-1 rounded-full transition-all"
                    style={{
                      width: '18px',
                      height: '18px',
                      background: '#FFFFFF',
                      left: idx === 0 ? '26px' : '4px',
                      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                    }}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
