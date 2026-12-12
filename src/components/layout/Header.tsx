import { Button } from '../ui/Button';

interface HeaderProps {
  onToggleSidebar?: () => void;
}

export function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 w-full bg-bg/90 backdrop-blur-md shadow-sm transition-all duration-300">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 max-w-7xl mx-auto w-full">
        
        {/* Logo & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          {onToggleSidebar && (
            <Button 
              kind="ghost" 
              size="sm" 
              onClick={onToggleSidebar} 
              className="lg:hidden !px-2 !h-9"
              aria-label="فتح القائمة"
            >
              ☰
            </Button>
          )}
          <span className="font-bold text-xl text-accent tracking-wider drop-shadow-sm">
            MedPhys Sim
          </span>
        </div>

        {/* Actions (Auth buttons placeholder) */}
        <div className="flex items-center gap-2">
          <Button size="sm" kind="secondary">تسجيل الدخول</Button>
        </div>
        
      </div>
    </header>
  );
}
