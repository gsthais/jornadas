import { createHmac } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

export function registration(request: Request, purpose: string) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const secret = process.env.FEEDBACK_HASH_SECRET;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!key || !secret || !url) return null;
  const address = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || 'local';
  return {
    db: createClient(url, key, { auth: { persistSession: false } }),
    requester: createHmac('sha256', secret).update(purpose + ':' + address).digest('hex'),
  };
}
