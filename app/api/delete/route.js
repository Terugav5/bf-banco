import { NextResponse } from 'next/server';
import { validateApiKey } from '@/lib/apikey';
import { deleteRecord } from '@/lib/storage';

export async function DELETE(req) {
  try {
    const body = await req.json();
    const { apiKey, collection, key } = body;

    if (!apiKey || !collection || !key)
      return NextResponse.json({ error: 'apiKey, collection and key are required' }, { status: 400 });

    const keyEntry = validateApiKey(apiKey);
    if (!keyEntry)
      return NextResponse.json({ error: 'Invalid API key' }, { status: 401 });

    if (collection === 'users' || collection === 'apikeys')
      return NextResponse.json({ error: 'Reserved collection name' }, { status: 403 });

    deleteRecord(collection, String(key));
    return NextResponse.json({ success: true, message: `Record "${key}" deleted from "${collection}"` });
  } catch (err) {
    if (err.message === 'Record not found')
      return NextResponse.json({ error: 'Record not found' }, { status: 404 });
    return NextResponse.json({ error: 'Server error: ' + err.message }, { status: 500 });
  }
}
