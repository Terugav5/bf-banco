import { NextResponse } from 'next/server';
import { createUser, getUserByEmail } from '@/lib/auth';
import { generateToken } from '@/lib/auth';

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!name || !email || !password)
      return NextResponse.json({ error: 'All fields required' }, { status: 400 });

    if (password.length < 6)
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });

    if (getUserByEmail(email))
      return NextResponse.json({ error: 'Email already in use' }, { status: 409 });

    const user = createUser({ name, email, password });
    const token = generateToken({ id: user.id, email: user.email });

    return NextResponse.json({ user, token }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
