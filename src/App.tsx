import { useState, useEffect } from 'react';
import { SettingsForm } from './components/SettingsForm';
import { Sun, Moon } from 'lucide-react';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Load and apply theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', prefersDark);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-150">
      {/* Top action bar */}
      <div className="max-w-md w-full mx-auto px-4 pt-6 flex justify-end">
        <button
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 dark:text-zinc-400 transition-all focus:outline-none"
        >
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>
      </div>

      {/* Main Container */}
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <SettingsForm />
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-[10px] text-zinc-400 dark:text-zinc-600 select-none">
        &copy; 2026 FlyRank Internship. FE-03 settings drill.
      </footer>
    </div>
  );
}

export default App;
