import { NextResponse } from 'next/server';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';
import { generateApiKey, getUserApiKeys } from '@/lib/apikey';

export async function POST(req) {
  const token = getTokenFromRequest(req);
  const payload = token ? verifyToken(token) : null;
  if (!payload)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  // Limit to 5 keys per user
  const existing = getUserApiKeys(payload.id);
  if (existing.length >= 5)
    return NextResponse.json({ error: 'Max 5 API keys allowed' }, { status: 400 });

  const { id, key } = generateApiKey(payload.id);
  return NextResponse.json({ success: true, id, key }, { status: 201 });
}
