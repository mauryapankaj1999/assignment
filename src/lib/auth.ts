import { jwtDecode } from 'jwt-decode';
import Cookies from 'js-cookie';

const JWT_SECRET = 'your-secret-key-change-in-production';
const TOKEN_KEY = 'auth-token';
const USER_KEY = 'auth-user';

export interface JWTPayload {
  userId: string;
  username: string;
  iat: number;
  exp: number;
}

// Simple in-memory user storage for demo purposes
const USERS_STORAGE_KEY = 'app-users';

// Get users from localStorage, create default ones if none exist
const getUsers = (): Array<{ id: string; username: string; password: string }> => {
  if (typeof window === 'undefined') {
    // Handle server-side rendering
    return [
      { id: '1', username: 'admin', password: 'password123' },
      { id: '2', username: 'user', password: 'user123' }
    ];
  }
  
  const stored = localStorage.getItem(USERS_STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  
  // First time setup - create some default users
  const defaultUsers = [
    { id: '1', username: 'admin', password: 'password123' },
    { id: '2', username: 'user', password: 'user123' }
  ];
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(defaultUsers));
  return defaultUsers;
};

// Persist user data to localStorage
const saveUsers = (users: Array<{ id: string; username: string; password: string }>) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }
};

// Create a simple token for user sessions
export const generateToken = (userId: string, username: string): string => {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  };
  
  const payload = {
    userId,
    username,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // expires in 24 hours
  };
  
  // Basic encoding for demo - not production ready
  const encodedHeader = btoa(JSON.stringify(header));
  const encodedPayload = btoa(JSON.stringify(payload));
  const signature = btoa(`${encodedHeader}.${encodedPayload}.${JWT_SECRET}`);
  
  return `${encodedHeader}.${encodedPayload}.${signature}`;
};

export const verifyToken = (token: string): JWTPayload | null => {
  try {
    const decoded = jwtDecode<JWTPayload>(token);
    
    // Make sure the token hasn't expired
    const now = Math.floor(Date.now() / 1000);
    if (decoded.exp < now) {
      console.error('Token has expired');
      return null;
    }
    
    return decoded;
  } catch (error) {
    console.error('Token verification failed:', error);
    return null;
  }
};

export const authenticateUser = (username: string, password: string) => {
  const users = getUsers();
  console.log('Available users:', users.map(u => u.username));
  console.log('Attempting login for:', username);
  
  // Look for matching username and password
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    console.log('Login successful for user:', user.username);
    const token = generateToken(user.id, user.username);
    return { user, token };
  }
  console.log('Login failed - user not found or password incorrect');
  return null;
};

export const registerUser = (username: string, password: string) => {
  try {
    const users = getUsers();
    console.log('Current users before registration:', users.map(u => u.username));
    
    // Make sure the username isn't already taken
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
      console.log('Registration failed - username already exists:', username);
      throw new Error('Username already exists');
    }

    // Create the new user account
    const newUser = {
      id: (users.length + 1).toString(),
      username,
      password
    };
    
    users.push(newUser);
    saveUsers(users); // Keep it in localStorage
    console.log('New user registered successfully:', newUser.username);
    console.log('Users after registration:', users.map(u => u.username));
    
    const token = generateToken(newUser.id, newUser.username);
    return { user: newUser, token };
  } catch (error) {
    console.error('Registration failed:', error);
    throw error;
  }
};

export const setAuthData = (user: any, token: string) => {
  Cookies.set(TOKEN_KEY, token, { expires: 1 }); // expires in 1 day
  Cookies.set(USER_KEY, JSON.stringify(user), { expires: 1 });
};

export const getAuthData = () => {
  const token = Cookies.get(TOKEN_KEY);
  const userStr = Cookies.get(USER_KEY);
  
  if (!token || !userStr) {
    return { user: null, token: null };
  }

  // Double-check that the token is still good
  const payload = verifyToken(token);
  if (!payload) {
    clearAuthData();
    return { user: null, token: null };
  }

  return {
    user: JSON.parse(userStr),
    token
  };
};

export const clearAuthData = () => {
  Cookies.remove(TOKEN_KEY);
  Cookies.remove(USER_KEY);
};

export const isTokenExpired = (token: string): boolean => {
  const payload = verifyToken(token);
  if (!payload) return true;
  
  const now = Math.floor(Date.now() / 1000);
  return payload.exp < now;
};