import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function getFilePath(collection) {
  const safe = collection.replace(/[^a-zA-Z0-9_-]/g, '');
  return path.join(DATA_DIR, `${safe}.json`);
}

export function readCollection(collection) {
  ensureDataDir();
  const filePath = getFilePath(collection);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify({}, null, 2));
    return {};
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return {};
  }
}

export function writeCollection(collection, data) {
  ensureDataDir();
  const filePath = getFilePath(collection);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

export function getRecord(collection, key) {
  const data = readCollection(collection);
  return data[key] || null;
}

export function setRecord(collection, key, value) {
  const data = readCollection(collection);
  data[key] = value;
  writeCollection(collection, data);
  return data[key];
}

export function updateRecord(collection, key, value) {
  const data = readCollection(collection);
  if (!data[key]) throw new Error('Record not found');
  data[key] = { ...data[key], ...value };
  writeCollection(collection, data);
  return data[key];
}

export function deleteRecord(collection, key) {
  const data = readCollection(collection);
  if (!data[key]) throw new Error('Record not found');
  delete data[key];
  writeCollection(collection, data);
  return true;
}

export function listCollections() {
  ensureDataDir();
  return fs.readdirSync(DATA_DIR)
    .filter(f => f.endsWith('.json') && f !== 'users.json' && f !== 'apikeys.json')
    .map(f => f.replace('.json', ''));
}

export function getStats() {
  ensureDataDir();
  const files = fs.readdirSync(DATA_DIR).filter(f => f.endsWith('.json'));
  let totalRecords = 0;
  const collections = [];

  for (const file of files) {
    if (file === 'users.json' || file === 'apikeys.json') continue;
    const name = file.replace('.json', '');
    const data = readCollection(name);
    const count = Object.keys(data).length;
    totalRecords += count;
    collections.push({ name, count });
  }

  return { totalCollections: collections.length, totalRecords, collections };
}
