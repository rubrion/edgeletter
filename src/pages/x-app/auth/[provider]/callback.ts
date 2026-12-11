import { finishOAuth, OAuthError, providerOf } from '@rubrion/core/oauth';
import type { APIRoute } from 'astro';
import { and, eq } from 'drizzle-orm';
import { getDbInstance, oauthAccounts, users } from '../../../../db';
import { findOrCreateUser, startSession } from '../../../../lib/auth';
import { OAUTH_COOKIE, oauthClient } from '../../../../lib/oauth';
import { safeNext } from '../../../../lib/redirects';

const fail = (code: 'oauth' | 'interrupted' | 'denied' | 'unverified') => `/signin?error=${code}`;

export const GET: APIRoute = async ({ params, url, cookies, redirect, request }) => {
  // params can be empty after the middleware's rewrite into /x-app: read the path too
  const provider = providerOf(params.provider ?? url.pathname.split('/').filter(Boolean).at(-2));
  const raw = cookies.get(OAUTH_COOKIE)?.value;
  cookies.set(OAUTH_COOKIE, '', { path: '/auth', maxAge: 0 });
  // older sign-ins set the cookie on /auth/google
  cookies.set(OAUTH_COOKIE, '', { path: '/auth/google', maxAge: 0 });
  let saved: { provider?: string; state?: string; verifier?: string; next?: string } = {};
  try {
    saved = raw ? JSON.parse(raw) : {};
  } catch {
    /* treated as missing */
  }
  const client = provider && oauthClient(provider);
  if (!provider || !client) return redirect('/signin', 302);
  if (url.searchParams.get('error') === 'access_denied') return redirect(fail('denied'), 302);
  const code = url.searchParams.get('code');
  if (!code || saved.provider !== provider || !saved.state || saved.state !== url.searchParams.get('state') || !saved.verifier) {
    return redirect(fail('interrupted'), 302);
  }

  let profile;
  try {
    profile = await finishOAuth(provider, client, { code, verifier: saved.verifier, redirectUri: `${url.origin}/auth/${provider}/callback` });
  } catch (err) {
    console.error(`${provider} sign-in failed`, err);
    return redirect(fail(err instanceof OAuthError && err.code === 'unverified' ? 'unverified' : 'oauth'), 302);
  }

  const db = getDbInstance();
  const [linked] = await db
    .select({ user: users })
    .from(oauthAccounts)
    .innerJoin(users, eq(users.id, oauthAccounts.userId))
    .where(and(eq(oauthAccounts.provider, provider), eq(oauthAccounts.providerUserId, profile.sub)))
    .limit(1);
  // finishOAuth only returns emails the provider verified, so linking by email is safe.
  const user = linked?.user ?? (await findOrCreateUser(profile.email, { name: profile.name, avatarUrl: profile.picture }));
  if (!linked) {
    await db.insert(oauthAccounts).values({ provider, providerUserId: profile.sub, userId: user.id }).onConflictDoNothing();
  }

  await startSession(cookies, user.id, { secure: url.protocol === 'https:', userAgent: request.headers.get('user-agent') });
  return redirect(safeNext(saved.next, url.origin), 302);
};
