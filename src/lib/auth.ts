import { User } from './types';

const API_BASE = 'http://localhost:3001/api';
const CURRENT_USER_KEY = 'cyber_awareness_current_user';
const TOKEN_KEY = 'cyber_awareness_token';
const USERS_KEY = 'cyber_awareness_users_fallback';

interface StoredUser {
  id: string;
  email: string;
  name: string;
  password: string;
  createdAt: string;
}

function getStoredUsers(): StoredUser[] {
  const usersStr = localStorage.getItem(USERS_KEY);
  return usersStr ? JSON.parse(usersStr) : [];
}

function saveUser(user: StoredUser): void {
  const users = getStoredUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function hashPassword(password: string): string {
  // Simple hash for fallback (in production, use proper hashing)
  return btoa(password);
}

export const authService = {
  signUp: async (name: string, email: string, password: string): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await fetch(`${API_BASE}/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.warn('Backend unavailable, using offline mode');
      // Fallback to localStorage
      const users = getStoredUsers();
      
      if (users.find(u => u.email === email)) {
        return { success: false, message: 'Email already registered' };
      }

      const newUser: StoredUser = {
        id: crypto.randomUUID(),
        email,
        name,
        password: hashPassword(password),
        createdAt: new Date().toISOString()
      };

      saveUser(newUser);
      return { success: true, message: 'Account created successfully! (Offline mode)' };
    }
  },

  signIn: async (email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> => {
    try {
      const response = await fetch(`${API_BASE}/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      
      if (data.success && data.user && data.token) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(data.user));
        localStorage.setItem(TOKEN_KEY, data.token);
        return {
          success: true,
          message: data.message,
          user: data.user
        };
      }

      return data;
    } catch (error) {
      console.warn('Backend unavailable, using offline mode');
      // Fallback to localStorage
      const users = getStoredUsers();
      const user = users.find(u => u.email === email && u.password === hashPassword(password));

      if (!user) {
        return { success: false, message: 'Invalid email or password' };
      }

      const currentUser: User = {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt
      };

      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
      localStorage.setItem(TOKEN_KEY, 'offline_token');

      return {
        success: true,
        message: 'Signed in successfully! (Offline mode)',
        user: currentUser
      };
    }
  },

  signOut: (): void => {
    localStorage.removeItem(CURRENT_USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem(CURRENT_USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken: (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
  },

  isAuthenticated: (): boolean => {
    return authService.getCurrentUser() !== null && authService.getToken() !== null;
  }
};

export function validatePassword(password: string): { valid: boolean; message: string } {
  if (password.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters' };
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one uppercase letter' };
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one lowercase letter' };
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one number' };
  }
  if (!/[!@#$%^&*]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one special character (!@#$%^&*)' };
  }
  return { valid: true, message: 'Strong password!' };
}

// Debug function to view all registered users from database (for development only)
export async function getAllUsers(): Promise<any[]> {
  try {
    const response = await fetch(`${API_BASE}/users`);
    const data = await response.json();
    return data.success ? data.users : [];
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
}

// Console helper function - call this in browser console
(window as any).viewAllUsers = async () => {
  try {
    const users = await getAllUsers();
    console.table(users.map(user => ({
      ID: user.id,
      Email: user.email,
      Name: user.name,
      'Created At': user.created_at
    })));
    console.log('Note: Passwords are securely hashed in the database and cannot be viewed.');
  } catch (error) {
    console.error('Error viewing users:', error);
  }
};
