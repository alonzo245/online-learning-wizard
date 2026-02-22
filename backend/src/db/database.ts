import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data');
const usersFile = path.join(dbPath, 'users.json');
const flowSessionsFile = path.join(dbPath, 'flow_sessions.json');

// Ensure data directory exists
if (!fs.existsSync(dbPath)) {
  fs.mkdirSync(dbPath, { recursive: true });
}

// Initialize JSON files if they don't exist
if (!fs.existsSync(usersFile)) {
  fs.writeFileSync(usersFile, JSON.stringify([], null, 2));
}

if (!fs.existsSync(flowSessionsFile)) {
  fs.writeFileSync(flowSessionsFile, JSON.stringify([], null, 2));
}

interface User {
  id: number;
  email: string;
  password_hash: string;
  created_at: string;
  updated_at: string;
}

interface FlowSession {
  id: number;
  user_id: number;
  flow_id: string;
  flow_type_id: string;
  current_step_id: string;
  completed_steps: string;
  submitted_data: string;
  created_at: string;
  updated_at: string;
}

function readUsers(): User[] {
  try {
    const data = fs.readFileSync(usersFile, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeUsers(users: User[]): void {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

function readFlowSessions(): FlowSession[] {
  try {
    const data = fs.readFileSync(flowSessionsFile, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeFlowSessions(sessions: FlowSession[]): void {
  fs.writeFileSync(flowSessionsFile, JSON.stringify(sessions, null, 2));
}

// Database operations
export const db = {
  users: {
    findById: (id: number): User | undefined => {
      return readUsers().find(u => u.id === id);
    },
    findByEmail: (email: string): User | undefined => {
      return readUsers().find(u => u.email === email);
    },
    create: (user: Omit<User, 'id'>): User => {
      const users = readUsers();
      const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
      const newUser: User = { ...user, id: newId };
      users.push(newUser);
      writeUsers(users);
      return newUser;
    },
    getAll: (): User[] => {
      return readUsers();
    },
  },
  flowSessions: {
    findByFlowId: (flowId: string, userId?: number): FlowSession | undefined => {
      const sessions = readFlowSessions();
      return sessions.find(s => 
        s.flow_id === flowId && (!userId || s.user_id === userId)
      );
    },
    findByUserId: (userId: number): FlowSession[] => {
      return readFlowSessions().filter(s => s.user_id === userId);
    },
    create: (session: Omit<FlowSession, 'id'>): FlowSession => {
      const sessions = readFlowSessions();
      const newId = sessions.length > 0 ? Math.max(...sessions.map(s => s.id)) + 1 : 1;
      const newSession: FlowSession = { ...session, id: newId };
      sessions.push(newSession);
      writeFlowSessions(sessions);
      return newSession;
    },
    update: (flowId: string, userId: number, updates: Partial<FlowSession>): boolean => {
      const sessions = readFlowSessions();
      // First try to find by flowId and userId
      let index = sessions.findIndex(s => s.flow_id === flowId && s.user_id === userId);
      // If not found and userId provided, try to find by flowId only (for updating after logout)
      if (index === -1 && userId) {
        index = sessions.findIndex(s => s.flow_id === flowId);
        // If found, update the userId to match the current user
        if (index !== -1) {
          sessions[index] = { ...sessions[index], user_id: userId, ...updates, updated_at: new Date().toISOString() };
          writeFlowSessions(sessions);
          return true;
        }
      }
      if (index === -1) return false;
      sessions[index] = { ...sessions[index], ...updates, updated_at: new Date().toISOString() };
      writeFlowSessions(sessions);
      return true;
    },
    updateByFlowId: (flowId: string, updates: Partial<FlowSession>): boolean => {
      const sessions = readFlowSessions();
      const index = sessions.findIndex(s => s.flow_id === flowId);
      if (index === -1) return false;
      sessions[index] = { ...sessions[index], ...updates, updated_at: new Date().toISOString() };
      writeFlowSessions(sessions);
      return true;
    },
    delete: (flowId: string, userId: number): boolean => {
      const sessions = readFlowSessions();
      const initialLength = sessions.length;
      const filtered = sessions.filter(s => !(s.flow_id === flowId && s.user_id === userId));
      if (filtered.length < initialLength) {
        writeFlowSessions(filtered);
        return true;
      }
      return false;
    },
  },
};

export default db;
