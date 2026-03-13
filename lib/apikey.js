import { v4 as uuidv4 } from 'uuid';
import { readCollection, writeCollection } from './storage.js';

export function generateApiKey(userId) {
  const keys = readCollection('apikeys');
  const key = `sk_${uuidv4().replace(/-/g, '').substring(0, 24)}`;
  const id = `key_${Date.now()}`;
  keys[id] = {
    id,
    key,
    userId,
    createdAt: new Date().toISOString(),
    calls: 0,
    lastUsed: null,
  };
  writeCollection('apikeys', keys);
  return { id, key };
}

export function validateApiKey(apiKey) {
  const keys = readCollection('apikeys');
  const entry = Object.values(keys).find(k => k.key === apiKey);
  if (!entry) return null;
  // Track usage
  entry.calls = (entry.calls || 0) + 1;
  entry.lastUsed = new Date().toISOString();
  const updated = readCollection('apikeys');
  updated[entry.id] = entry;
  writeCollection('apikeys', updated);
  return entry;
}

export function getUserApiKeys(userId) {
  const keys = readCollection('apikeys');
  return Object.values(keys).filter(k => k.userId === userId);
}

export function deleteApiKey(keyId, userId) {
  const keys = readCollection('apikeys');
  if (!keys[keyId] || keys[keyId].userId !== userId) return false;
  delete keys[keyId];
  writeCollection('apikeys', keys);
  return true;
}
