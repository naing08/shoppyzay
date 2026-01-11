'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { LOGIN_USER, REGISTER_USER } from '@/lib/graphql/mutations';
import { GET_USER_PROFILE } from '@/lib/graphql/queries';
import { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { refetch: refetchUser } = useQuery(GET_USER_PROFILE, {
    skip: !user,
    onCompleted: (data) => {
      setUser(data.me);
    },
  });

  const [loginMutation] = useMutation(LOGIN_USER);
  const [registerMutation] = useMutation(REGISTER_USER);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      refetchUser();
    } else {
      setIsLoading(false);
    }
  }, [refetchUser]);

  const login = async (email: string, password: string) => {
    try {
      const { data } = await loginMutation({
        variables: { email, password },
      });
      
      const { token, user } = data.login;
      localStorage.setItem('authToken', token);
      setUser(user);
    } catch (error) {
      throw error;
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const { data } = await registerMutation({
        variables: { name, email, password },
      });
      
      const { token, user } = data.register;
      localStorage.setItem('authToken', token);
      setUser(user);
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};