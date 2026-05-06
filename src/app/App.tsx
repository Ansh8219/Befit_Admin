import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import EnhancedLogin from './components/EnhancedLogin';
import EnhancedDashboard from './components/EnhancedDashboard';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <ThemeProvider>
        <EnhancedLogin onLogin={() => setIsLoggedIn(true)} />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <EnhancedDashboard onLogout={handleLogout} />
    </ThemeProvider>
  );
}