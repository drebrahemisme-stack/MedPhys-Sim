import { NavLink } from 'react-router-dom';
import { ROUTES } from '../../lib/constants';
import { cn } from '../../lib/cn';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user } = useAuth();

  // بناء القائمة بناءً على صلاحيات اليوزر
  const navLinks: { to: string; label: string; icon: string }[] = [
    { to: ROUTES.HOME, label: 'الرئيسية', icon: '🏠' },
  ];

  if (user?.role === 'admin') {
    navLinks.push({ to: ROUTES.ADMIN, label: 'لوحة التحكم', icon: '⚙️' });
  }

  if (!user) {
    navLinks.push({ to: ROUTES.LOGIN, label: 'تسجيل الدخول', icon: '🔑' });
  }

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-text/20 backdrop-blur-sm transition-opacity lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={cn(
          'fixed inset-y-0 right-0 z-50 w-64 bg-bg shadow-out flex flex-col transition-transform duration-300 ease-in-out',
          'lg:static lg:translate-x-0 lg:shadow-none lg:bg-transparent lg:w-64 lg:z-0',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header (Mobile only) */}
        <div className="flex h-16 items-center justify-between px-4 lg:hidden border-b border-bg/50">
          <span className="font-bold text-xl text-accent">MedPhys Sim</span>
          <button onClick={onClose} className="text-2xl text-text hover:text-high">
            ✕
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-3 mt-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => {
                if (window.innerWidth < 1024) onClose();
              }}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-4 py-3 rounded-soft font-bold transition-all duration-200',
                  isActive
                    ? 'bg-bg shadow-in text-accent'
                    : 'text-text hover:shadow-btn-out hover:bg-bg/50'
                )
              }
            >
              <span className="text-xl">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
