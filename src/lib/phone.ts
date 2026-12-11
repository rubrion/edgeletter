/**
 * The account's phone, confirmed by a 6-digit code over WhatsApp or SMS
 * (Rubrion's shared sender, @rubrion/core/otp). Asked once: new accounts
 * before their first publication, older ones at their next visit (middleware).
 * Codes live in login_tokens keyed `tel:<user>:<phone>`, so a phone code never
 * signs anyone in.
 */
import { channels as otpChannels, codeMessage, sendText, takeSend, type Channel, type OtpEnv, type SendCounter } from '@rubrion/core/otp';
import { env } from 'cloudflare:workers';
import { and, eq, inArray, sql } from 'drizzle-orm';
import { getDbInstance, otpSends, users } from '../db';
import { consumeLoginCode, issueSignIn, normalizeEmail } from './auth';

const cfg = () => env as unknown as OtpEnv & { REVIEW_EMAIL?: string };

export const phoneChannels = (): Channel[] => otpChannels(cfg());

const counter: SendCounter = {
  async read(keys, day) {
    return getDbInstance().select({ who: otpSends.who, count: otpSends.count, lastAt: otpSends.lastAt }).from(otpSends).where(and(eq(otpSends.day, day), inArray(otpSends.who, keys)));
  },
  async bump(keys, day, now) {
    const db = getDbInstance();
    await db.batch(
      keys.map((who) =>
        db.insert(otpSends).values({ who, day, count: 1, lastAt: now }).onConflictDoUpdate({ target: [otpSends.who, otpSends.day], set: { count: sql`${otpSends.count} + 1`, lastAt: now } }),
      ) as unknown as [never, ...never[]],
    );
  },
};

const key = (userId: string, phone: string) => `tel:${userId}:${phone}`;

export type SendResult = { ok: true } | { ok: false; error: 'wait' | 'sends' | 'channel-down' | 'taken'; waitSeconds?: number };

/** Rate-limited code to the phone; refuses a phone another account already confirmed. */
export async function sendPhoneCode(input: { userId: string; phone: string; channel: Channel; ip: string; lang: 'pt' | 'en' }): Promise<SendResult> {
  const db = getDbInstance();
  const [owner] = await db.select({ id: users.id }).from(users).where(eq(users.phone, input.phone)).limit(1);
  if (owner && owner.id !== input.userId) return { ok: false, error: 'taken' };
  const block = await takeSend(counter, { user: input.userId, phone: input.phone, ip: input.ip, channel: input.channel });
  if (block) return { ok: false, ...block };
  const { code } = await issueSignIn(key(input.userId, input.phone));
  const sent = await sendText(cfg(), input.channel, input.phone, codeMessage(input.channel, 'EdgeLetter', code, input.lang));
  return sent ? { ok: true } : { ok: false, error: 'channel-down' };
}

/** True when the code matches; the phone is then the account's, confirmed now. */
export async function confirmPhone(userId: string, phone: string, code: string): Promise<boolean> {
  if (!(await consumeLoginCode(key(userId, phone), code.replace(/\s+/g, '')))) return false;
  await getDbInstance().update(users).set({ phone, phoneVerifiedAt: new Date() }).where(eq(users.id, userId));
  return true;
}

/** Whether this account still has to confirm a phone (never the store-review account, nor when no channel is set up). */
export const needsPhone = (user: { email: string; phoneVerifiedAt: Date | null }): boolean =>
  !user.phoneVerifiedAt && phoneChannels().length > 0 && !(cfg().REVIEW_EMAIL && normalizeEmail(cfg().REVIEW_EMAIL!) === normalizeEmail(user.email));
