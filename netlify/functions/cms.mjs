import { withSupabase } from '@supabase/server';

/**
 * Netlify Function v2 handler protected by @supabase/server JWT verification.
 * Reads SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY, and
 * SUPABASE_JWKS_URL from Netlify Environment Variables.
 */
export default withSupabase({ auth: 'user' }, async (req, ctx) => {
  const url = new URL(req.url);
  const subPath = url.pathname
    .replace(/^\/\.netlify\/functions\/cms/, '')
    .replace(/^\/api\/cms/, '') || '/';

  if (req.method === 'GET' && (subPath === '/' || subPath === '/me')) {
    const { data: profile, error } = await ctx.supabase
      .from('profiles')
      .select('id, email, display_name, role, created_at')
      .eq('id', ctx.user.sub)
      .maybeSingle();

    if (error) {
      return Response.json({ ok: false, error: error.message }, { status: 500 });
    }
    return Response.json({ ok: true, user: ctx.user, profile });
  }

  if (req.method === 'GET' && subPath === '/dashboard') {
    const [postsRes, pubRes, catRes, seoRes, mediaRes] = await Promise.all([
      ctx.supabase.from('posts').select('id', { count: 'exact', head: true }),
      ctx.supabase.from('posts').select('id', { count: 'exact', head: true }).eq('status', 'published'),
      ctx.supabase.from('categories').select('id', { count: 'exact', head: true }),
      ctx.supabase.from('seo_metadata').select('id', { count: 'exact', head: true }),
      ctx.supabase.from('media').select('id', { count: 'exact', head: true }),
    ]);

    return Response.json({
      ok: true,
      counts: {
        posts_total: postsRes.count ?? 0,
        posts_published: pubRes.count ?? 0,
        categories_total: catRes.count ?? 0,
        seo_total: seoRes.count ?? 0,
        media_total: mediaRes.count ?? 0,
      },
    });
  }

  return Response.json({ ok: false, error: 'Not found' }, { status: 404 });
});
