import { NextResponse } from 'next/server';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';
import { deleteApiKey } from '@/lib/apikey';

export async function DELETE(req) {
  const token = getTokenFromRequest(req);
  const payload = token ? verifyToken(token) : null;
  if (!payload)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { keyId } = await req.json();
    if (!keyId)
      return NextResponse.json({ error: 'keyId is required' }, { status: 400 });

    const deleted = deleteApiKey(keyId, payload.id);
    if (!deleted)
      return NextResponse.json({ error: 'Key not found or not yours' }, { status: 404 });

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
