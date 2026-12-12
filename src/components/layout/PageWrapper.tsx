import { useState, ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

interface PageWrapperProps {
  children: ReactNode;
}

export function PageWrapper({ children }: PageWrapperProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text transition-colors duration-300">
      {/* Header */}
      <Header onToggleSidebar={() => setIsSidebarOpen(true)} />

      {/* Main Content Area */}
      <div className="flex-1 flex w-full max-w-[100vw] mx-auto">
        {/* Sidebar */}
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
        />

        {/* Page Content */}
        <main className="flex-1 w-full p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>

      {/* Footer */}
      <footer className="py-6 text-center text-sm font-bold text-dim shadow-in mt-auto">
        &copy; {new Date().getFullYear()} MedPhys Sim — منصة تدريب الفيزياء الطبية
      </footer>
    </div>
  );
}
