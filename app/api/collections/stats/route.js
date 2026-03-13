import { NextResponse } from 'next/server';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';
import { getStats } from '@/lib/storage';

export async function GET(req) {
  const token = getTokenFromRequest(req);
  if (!token || !verifyToken(token))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const stats = getStats();
    return NextResponse.json(stats);
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
