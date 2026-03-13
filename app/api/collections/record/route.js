import { NextResponse } from 'next/server';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';
import { setRecord, deleteRecord } from '@/lib/storage';

export async function POST(req) {
  const token = getTokenFromRequest(req);
  if (!token || !verifyToken(token))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { collection, key, data } = await req.json();
    if (!collection || !key || data === undefined)
      return NextResponse.json({ error: 'collection, key and data are required' }, { status: 400 });

    if (collection === 'users' || collection === 'apikeys')
      return NextResponse.json({ error: 'Reserved collection' }, { status: 403 });

    const result = setRecord(collection, String(key), data);
    return NextResponse.json({ success: true, key, data: result });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(req) {
  const token = getTokenFromRequest(req);
  if (!token || !verifyToken(token))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { collection, key } = await req.json();
    if (!collection || !key)
      return NextResponse.json({ error: 'collection and key are required' }, { status: 400 });

    if (collection === 'users' || collection === 'apikeys')
      return NextResponse.json({ error: 'Reserved collection' }, { status: 403 });

    deleteRecord(collection, String(key));
    return NextResponse.json({ success: true });
  } catch (err) {
    if (err.message === 'Record not found')
      return NextResponse.json({ error: 'Record not found' }, { status: 404 });
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
