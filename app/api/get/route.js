import { NextResponse } from 'next/server';
import { validateApiKey } from '@/lib/apikey';
import { getRecord, readCollection } from '@/lib/storage';

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const apiKey = searchParams.get('apiKey');
    const collection = searchParams.get('collection');
    const key = searchParams.get('key');

    if (!apiKey || !collection)
      return NextResponse.json({ error: 'apiKey and collection are required' }, { status: 400 });

    const keyEntry = validateApiKey(apiKey);
    if (!keyEntry)
      return NextResponse.json({ error: 'Invalid API key' }, { status: 401 });

    if (collection === 'users' || collection === 'apikeys')
      return NextResponse.json({ error: 'Reserved collection name' }, { status: 403 });

    if (key) {
      const record = getRecord(collection, String(key));
      if (!record) return NextResponse.json({ error: 'Record not found' }, { status: 404 });
      return NextResponse.json({ success: true, collection, key, data: record });
    } else {
      const all = readCollection(collection);
      return NextResponse.json({ success: true, collection, data: all, count: Object.keys(all).length });
    }
  } catch (err) {
    return NextResponse.json({ error: 'Server error: ' + err.message }, { status: 500 });
  }
}
