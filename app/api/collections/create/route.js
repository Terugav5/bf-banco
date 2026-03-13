import { NextResponse } from 'next/server';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';
import { readCollection, writeCollection } from '@/lib/storage';

export async function POST(req) {
  const token = getTokenFromRequest(req);
  if (!token || !verifyToken(token))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { name } = await req.json();
    if (!name || !/^[a-zA-Z0-9_-]+$/.test(name))
      return NextResponse.json({ error: 'Invalid collection name (alphanumeric, _ and - only)' }, { status: 400 });

    if (name === 'users' || name === 'apikeys')
      return NextResponse.json({ error: 'Reserved collection name' }, { status: 403 });

    // Create empty collection file if it doesn't exist
    readCollection(name); // This auto-creates the file
    return NextResponse.json({ success: true, name });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
