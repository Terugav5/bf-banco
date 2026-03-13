import { NextResponse } from 'next/server';
import { validateApiKey } from '@/lib/apikey';
import { setRecord } from '@/lib/storage';

export async function POST(req) {
  try {
    const body = await req.json();
    const { apiKey, collection, key, data } = body;

    if (!apiKey || !collection || !key || data === undefined)
      return NextResponse.json({ error: 'apiKey, collection, key and data are required' }, { status: 400 });

    if (!/^[a-zA-Z0-9_-]+$/.test(collection))
      return NextResponse.json({ error: 'Invalid collection name' }, { status: 400 });

    const keyEntry = validateApiKey(apiKey);
    if (!keyEntry)
      return NextResponse.json({ error: 'Invalid API key' }, { status: 401 });

    if (collection === 'users' || collection === 'apikeys')
      return NextResponse.json({ error: 'Reserved collection name' }, { status: 403 });

    const result = setRecord(collection, String(key), data);
    return NextResponse.json({ success: true, collection, key, data: result });
  } catch (err) {
    return NextResponse.json({ error: 'Server error: ' + err.message }, { status: 500 });
  }
}
