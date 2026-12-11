/**
 * Sign in with Google, Microsoft or GitHub (@rubrion/core/oauth). Each one shows
 * only when its client id and secret are set: GOOGLE_*, MICROSOFT_*, GITHUB_*
 * (CLIENT_ID / CLIENT_SECRET). Callback: https://app.edgeletter.blog/auth/<provider>/callback.
 */
import { clientFromEnv, PROVIDERS, type OAuthProviderId } from '@rubrion/core/oauth';
import { env } from 'cloudflare:workers';

export const oauthClient = (p: OAuthProviderId) => clientFromEnv(env as unknown as Record<string, unknown>, p);
export const enabledProviders = (): OAuthProviderId[] => PROVIDERS.filter((p) => oauthClient(p));
export const OAUTH_COOKIE = 'el_oauth';
