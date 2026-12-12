import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { User, UserRole } from '../types';
import { DEFAULT_TENANT_ID } from '../lib/constants';

interface AuthContextData {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  mockLogin: (role: UserRole) => void;
  loginDemo: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const mockLogin = useCallback((role: UserRole) => {
    setLoading(true);
    setTimeout(() => {
      setUser({
        id: 'mock-user-123',
        tenantId: DEFAULT_TENANT_ID,
        email: 'mock@medphys.sim',
        authProvider: 'email',
        userTypeId: role === 'admin' ? 'expert' : 'student',
        role,
        registrationStatus: 'approved',
        preferredMode: 'guided',
        accessGrants: [],
      });
      setLoading(false);
    }, 300);
  }, []);

  const loginDemo = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setUser({
        id: 'demo-user-123',
        tenantId: DEFAULT_TENANT_ID,
        email: 'demo@medphys.sim',
        authProvider: 'anonymous',
        userTypeId: 'student',
        role: 'trainee',
        registrationStatus: 'demo',
        preferredMode: 'guided',
        accessGrants: [],
      });
      setLoading(false);
    }, 300);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        loading, 
        isAuthenticated: !!user, 
        mockLogin, 
        loginDemo,
        logout 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
