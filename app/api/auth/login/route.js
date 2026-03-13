import { NextResponse } from 'next/server';
import { getUserByEmail, verifyPassword, generateToken } from '@/lib/auth';

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password)
      return NextResponse.json({ error: 'Email and password required' }, { status: 400 });

    const users = (await import('@/lib/storage')).readCollection('users');
    const user = Object.values(users).find(u => u.email === email);

    if (!user || !verifyPassword(password, user.password))
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

    const { password: _, ...safeUser } = user;
    const token = generateToken({ id: user.id, email: user.email });

    return NextResponse.json({ user: safeUser, token });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
