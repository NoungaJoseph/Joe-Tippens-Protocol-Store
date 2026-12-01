import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { API_URL } from '../config/api';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  savedProducts?: string[];
  orders?: any[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => Promise<void>;
  register: (firstName: string, lastName: string, email: string, password?: string) => Promise<void>;
  logout: () => void;
  toggleSavedProduct: (productId: string) => Promise<void>;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('pureprotocol_token');
      if (token) {
        try {
          const res = await fetch(`${API_URL}/auth/me`, {
            signal: AbortSignal.timeout(8000),
            headers: {
              'x-auth-token': token
            }
          });
          if (res.ok) {
            const userData = await res.json();
            setUser({
              id: userData.id || userData._id,
              firstName: userData.firstName,
              lastName: userData.lastName,
              email: userData.email,
              savedProducts: userData.savedProducts || [],
              orders: userData.orders || []
            });
          } else if (res.status === 401 || res.status === 403) {
            localStorage.removeItem('pureprotocol_token');
          }
        } catch (error) {
          console.error('Failed to load user', error);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  const login = async (email: string, password?: string) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    let data;
    try {
      data = await res.json();
    } catch (err) {
      throw new Error(`Server connection failed. Please ensure your backend is running properly and connected to the database. (Status: ${res.status})`);
    }

    if (!res.ok) {
      throw new Error(data?.msg || 'Login failed');
    }

    localStorage.setItem('pureprotocol_token', data.token);
    setUser(data.user);
  };

  const register = async (firstName: string, lastName: string, email: string, password?: string) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ firstName, lastName, email, password })
    });

    let data;
    try {
      data = await res.json();
    } catch (err) {
      throw new Error(`Server connection failed. Please ensure your backend is running properly and connected to the database. (Status: ${res.status})`);
    }

    if (!res.ok) {
      throw new Error(data?.msg || 'Registration failed');
    }

    localStorage.setItem('pureprotocol_token', data.token);
    setUser(data.user);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pureprotocol_token');
  };

  const toggleSavedProduct = async (productId: string) => {
    const token = localStorage.getItem('pureprotocol_token');
    if (!token || !user) return;

    try {
      const res = await fetch(`${API_URL}/auth/save-product`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({ productId })
      });

      if (res.ok) {
        const updatedSavedProducts = await res.json();
        setUser({ ...user, savedProducts: updatedSavedProducts });
      }
    } catch (error) {
      console.error('Failed to toggle saved product', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, toggleSavedProduct, isAuthenticated: !!user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
