import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('sb_user');
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const register = async (name, email, password, role) => {
    // Check if email already exists
    const { data: existing } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (existing) throw new Error('An account with this email already exists.');

    const { data, error } = await supabase
      .from('users')
      .insert([{ name, email, password, role: role || 'attendee' }])
      .select()
      .single();

    if (error) throw error;

    const userInfo = { id: data.id, name: data.name, email: data.email, role: data.role };
    localStorage.setItem('sb_user', JSON.stringify(userInfo));
    setUser(userInfo);
    return userInfo;
  };

  const login = async (email, password) => {
    const { data, error } = await supabase
      .from('users')
      .select('id, name, email, role, password')
      .eq('email', email)
      .single();

    if (error || !data) throw new Error('Invalid email or password.');
    if (data.password !== password) throw new Error('Invalid email or password.');

    const userInfo = { id: data.id, name: data.name, email: data.email, role: data.role };
    localStorage.setItem('sb_user', JSON.stringify(userInfo));
    setUser(userInfo);
    return userInfo;
  };

  const logout = () => {
    localStorage.removeItem('sb_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
