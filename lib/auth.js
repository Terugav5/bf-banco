import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { readCollection, writeCollection } from './storage.js';

const JWT_SECRET = process.env.JWT_SECRET || 'discorddb_secret_key_change_in_production';

export function hashPassword(password) {
  return bcrypt.hashSync(password, 10);
}

export function verifyPassword(password, hash) {
  return bcrypt.compareSync(password, hash);
}

export function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

export function getTokenFromRequest(req) {
  const auth = req.headers.get('authorization');
  if (auth && auth.startsWith('Bearer ')) return auth.slice(7);
  return null;
}

export function getUserByEmail(email) {
  const users = readCollection('users');
  return Object.values(users).find(u => u.email === email) || null;
}

export function createUser({ name, email, password }) {
  const users = readCollection('users');
  const id = `user_${Date.now()}`;
  const user = {
    id,
    name,
    email,
    password: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  users[id] = user;
  writeCollection('users', users);
  const { password: _, ...safe } = user;
  return safe;
}

export function getUserById(id) {
  const users = readCollection('users');
  if (!users[id]) return null;
  const { password: _, ...safe } = users[id];
  return safe;
}
