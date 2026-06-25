import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function Header() {
  const location = useLocation();
  const { reviewStats } = useApp();

  const navItems = [
    { path: '/', label: '首页', icon: '🏠' },
    { path: '/training', label: '训练', icon: '📚' },
    { path: '/review', label: `复习${reviewStats.dueToday > 0 ? `(${reviewStats.dueToday})` : ''}`, icon: '🔄' },
    { path: '/stats', label: '统计', icon: '📊' },
    { path: '/settings', label: '设置', icon: '⚙️' },
  ];

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🧠</span>
          <div>
            <h1 className="text-lg font-bold text-primary-700 leading-tight">
              命名训练
            </h1>
            <p className="text-xs text-gray-400 leading-tight">失语康复助手</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 flex items-center gap-1.5 ${
                location.pathname === item.path
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Mobile nav */}
        <nav className="flex md:hidden items-center gap-1">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`p-2 rounded-lg text-sm transition-colors ${
                location.pathname === item.path
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-500'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
