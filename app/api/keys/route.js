import { NextResponse } from 'next/server';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';
import { getUserApiKeys } from '@/lib/apikey';

export async function GET(req) {
  const token = getTokenFromRequest(req);
  const payload = token ? verifyToken(token) : null;
  if (!payload)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const keys = getUserApiKeys(payload.id);
  return NextResponse.json({ keys });
}
