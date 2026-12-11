import { providerOf, startOAuth } from '@rubrion/core/oauth';
import type { APIRoute } from 'astro';
import { OAUTH_COOKIE, oauthClient } from '../../../lib/oauth';

/** GET /auth/<google|microsoft|github>?next= → the provider's consent screen. */
export const GET: APIRoute = async ({ params, url, cookies, redirect }) => {
  // params can be empty after the middleware's rewrite into /x-app: read the path too
  const provider = providerOf(params.provider ?? url.pathname.split('/').filter(Boolean).pop());
  const client = provider && oauthClient(provider);
  if (!provider || !client) return redirect('/signin', 302);
  const { url: target, state, verifier } = await startOAuth(provider, client, `${url.origin}/auth/${provider}/callback`);
  const next = url.searchParams.get('next') ?? '/';
  // state + PKCE verifier + destination ride in a short-lived cookie scoped to the callbacks.
  cookies.set(OAUTH_COOKIE, JSON.stringify({ provider, state, verifier, next }), { path: '/auth', httpOnly: true, sameSite: 'lax', secure: url.protocol === 'https:', maxAge: 600 });
  return redirect(target, 302);
};
