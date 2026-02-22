import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db/database';
import { User, UserCreate, UserLogin, AuthResponse } from '../models/user';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

export async function createUser(userData: UserCreate): Promise<User> {
  // Check if user already exists
  const existingUser = db.users.findByEmail(userData.email);
  if (existingUser) {
    throw new Error('User with this email already exists');
  }

  // Hash password
  const passwordHash = await bcrypt.hash(userData.password, 10);

  // Create user
  const now = new Date().toISOString();
  const user = db.users.create({
    email: userData.email,
    password_hash: passwordHash,
    created_at: now,
    updated_at: now,
  });

  return user;
}

export async function loginUser(credentials: UserLogin): Promise<AuthResponse> {
  // Find user by email
  const user = db.users.findByEmail(credentials.email);
  
  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Verify password
  const isValidPassword = await bcrypt.compare(credentials.password, user.password_hash);
  if (!isValidPassword) {
    throw new Error('Invalid email or password');
  }

  // Generate JWT token
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN } as jwt.SignOptions
  );

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
    },
  };
}

export function getUserById(userId: number): User | undefined {
  return db.users.findById(userId);
}

export function getUserByEmail(email: string): User | undefined {
  return db.users.findByEmail(email);
}
