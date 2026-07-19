import { config } from 'dotenv';

// Nest does not load .env on its own. Load it here, before any module reads
// process.env at import time (JwtModule.register and JwtStrategy both do).
// .env.local wins over .env, matching the Next.js frontend's precedence.
config({ path: '.env.local' });
config({ path: '.env' });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `${name} is not set. Refusing to start: a predictable signing key would let ` +
        `anyone forge an admin token and approve quotes or inject tracking events.`,
    );
  }
  return value;
}

export const JWT_SECRET = required('JWT_SECRET');
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '1d';
