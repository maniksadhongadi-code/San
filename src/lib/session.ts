import { cookies } from 'next/headers';

type SessionPayload = {
  userId: string;
  role: 'admin' | 'customer';
};

const SESSION_COOKIE_NAME = 'sanatani_session';

export async function createSession(payload: SessionPayload) {
  cookies().set(SESSION_COOKIE_NAME, JSON.stringify(payload), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // One week
    path: '/',
    sameSite: 'lax',
  });
}

export async function getSession(): Promise<SessionPayload | null> {
  const sessionCookie = cookies().get(SESSION_COOKIE_NAME);

  if (!sessionCookie) {
    return null;
  }

  try {
    return JSON.parse(sessionCookie.value);
  } catch (error) {
    // If parsing fails, the cookie is invalid.
    return null;
  }
}

export async function deleteSession() {
  cookies().delete(SESSION_COOKIE_NAME);
}
