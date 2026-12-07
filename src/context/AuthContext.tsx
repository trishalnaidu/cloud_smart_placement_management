import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  updateUser: (updated: Partial<User>) => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data for demo
const mockUsers: Record<string, User> = {
  'student@demo.com': { id: 's001', name: 'Arjun Sharma', email: 'student@demo.com', role: 'student', avatar: undefined },
  'institution@demo.com': { id: 'i001', name: 'Dr. R.K. Sharma (IIT Delhi)', email: 'institution@demo.com', role: 'institution' },
  'company@demo.com': { id: 'c001', name: 'Google India HR', email: 'company@demo.com', role: 'company' },
  'admin@demo.com': { id: 'admin001', name: 'Super Admin', email: 'admin@demo.com', role: 'admin' },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('cspm_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('cspm_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, _password: string, role: UserRole) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 400));
    
    // Find user by email or use role-based mock
    let loggedInUser = mockUsers[email];
    if (!loggedInUser) {
      // Create a default user based on role
      const roleDefaults: Record<UserRole, User> = {
        student: { id: 's001', name: 'Arjun Sharma', email, role: 'student' },
        institution: { id: 'i001', name: 'TPO Officer', email, role: 'institution' },
        company: { id: 'c001', name: 'Company HR', email, role: 'company' },
        admin: { id: 'admin001', name: 'Platform Admin', email, role: 'admin' },
      };
      loggedInUser = roleDefaults[role];
    }

    // Check if there is an updated student name in student profile storage
    if (role === 'student') {
      try {
        const studentProfile = localStorage.getItem('cspm_student_profile');
        if (studentProfile) {
          const parsed = JSON.parse(studentProfile);
          if (parsed.name) loggedInUser.name = parsed.name;
          if (parsed.email) loggedInUser.email = parsed.email;
        }
      } catch (e) {}
    }
    
    setUser(loggedInUser);
    localStorage.setItem('cspm_user', JSON.stringify(loggedInUser));
    localStorage.setItem('cspm_token', 'mock-jwt-token');
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cspm_user');
    localStorage.removeItem('cspm_token');
  };

  const updateUser = (updated: Partial<User>) => {
    setUser(prev => {
      if (!prev) return prev;
      const next = { ...prev, ...updated };
      localStorage.setItem('cspm_user', JSON.stringify(next));
      return next;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, isAuthenticated: !!user, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
