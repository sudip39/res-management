// Auth & Role-Based Access module
// Handles authentication and user role management

import { User, UserRole } from '../../types';

// In-memory user store (replace with DB integration later)
let users: User[] = [];
let sessions: Record<string, string> = {}; // sessionId -> userId

// Register a new user
export function registerUser(user: User) {
  if (users.find(u => u.email === user.email)) {
    throw new Error('User already exists');
  }
  users.push(user);
}

// Authenticate user (dummy: just checks email and isActive)
export function loginUser(email: string): string | null {
  const user = users.find(u => u.email === email && u.isActive);
  if (!user) return null;
  const sessionId = Math.random().toString(36).slice(2);
  sessions[sessionId] = user.id;
  return sessionId;
}

// Logout user
export function logoutUser(sessionId: string) {
  delete sessions[sessionId];
}

// Get user by session
export function getUserBySession(sessionId: string): User | null {
  const userId = sessions[sessionId];
  return users.find(u => u.id === userId) || null;
}

// Check if user has a required role
export function hasRole(user: User, role: UserRole): boolean {
  return user.role === role;
}
