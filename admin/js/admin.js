(function () {
  'use strict';

  const cfg = window.CF_SUPABASE_CONFIG;
  if (!window.supabase || !cfg || !cfg.url || !cfg.publishableKey) {
    return;
  }

  const sb = window.supabase.createClient(cfg.url, cfg.publishableKey);
  let currentProfile = null;

  function esc(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function slugify(str) {
    return String(str || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 160) || `item-${Date.now()}`;
  }

  function showToast(msg, isError = false) {
    const el = document.getElementById('globalToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle('is-error', isError);
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => { el.hidden = true; }, 4500);
  }

  // --- LOGIN PAGE ---
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    const toggleBtn = document.getElementById('togglePassBtn');
    const passInput = document.getElementById('loginPassword');
    const alertBox = document.getElementById('loginAlert');
    const infoBox = document.getElementById('loginInfo');
    const signupBtn = document.getElementById('signupBtn');

    if (toggleBtn && passInput) {
      toggleBtn.addEventListener('click', () => {
        const show = passInput.type === 'password';
        passInput.type = show ? 'text' : 'password';
        toggleBtn.textContent = show ? 'Hide' : 'Show';
      });
    }

    sb.auth.getSession().then(({ data }) => {
      if (data?.session) {
        window.location.replace('index.html');
      }
    });

    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      alertBox.hidden = true;
      infoBox.hidden = true;
      const email = document.getElementById('loginEmail').value.trim();
      const password = passInput.value;
      const btn = document.getElementById('loginSubmitBtn');
      btn.disabled = true;

      const { error } = await sb.auth.signInWithPassword({ email, password });
      btn.disabled = false;
      if (error) {
        alertBox.textContent = error.message;
        alertBox.hidden = false;
        return;
      }
      window.location.replace('index.html');
    });

    signupBtn?.addEventListener('click', async () => {
      alertBox.hidden = true;
      infoBox.hidden = true;
      const email = document.getElementById('loginEmail').value.trim();
      const password = passInput.value;
      if (!email || password.length < 8) {
        alertBox.textContent = 'Enter a valid email and a password of at least 8 characters to create an account.';
        alertBox.hidden = false;
        return;
      }
      signupBtn.disabled = true;
      const { data, error } = await sb.auth.signUp({ email, password });
      signupBtn.disabled = false;
      if (error) {
        alertBox.textContent = error.message;
        alertBox.hidden = false;
        return;
      }
      if (data?.session) {
        window.location.replace('index.html');
      } else {
        infoBox.textContent = 'Account created! Check your email to confirm, then sign in.';
        infoBox.hidden = false;
      }
    });
    return;
  }

  // --- DASHBOARD PAGE ---
  const sidebar = document.getElementById('adminSidebar');
  if (!sidebar) return;

  const backdrop = document.getElementById('adminBackdrop');
  const toggleBtn = document.getElementById('sidebarToggleBtn');

  function closeSidebar() {
    sidebar.classList.remove('is-open');
    if (backdrop) backdrop.hidden = true;
  }
  toggleBtn?.addEventListener('click', () => {
    const open = !sidebar.classList.contains('is-open');
    sidebar.classList.toggle('is-open', open);
    if (backdrop) backdrop.hidden = !open;
  });
  backdrop?.addEventListener('click', closeSidebar);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSidebar(); });

  const sectionTitles = {
    dashboard: 'Dashboard',
    posts: 'Posts & Guides',
    categories: 'Categories',
    seo: 'Calculator & Page SEO',
    media: 'Media Library',
    users: 'Users & Roles',
    settings: 'Site Settings',
  };

  function switchSection(name) {
    document.querySelectorAll('.cf-nav-item').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.section === name);
    });
    document.querySelectorAll('.cf-section').forEach((s) => {
      const active = s.id === `sec-${name}`;
      s.hidden = !active;
      s.classList.toggle('is-active', active);
    });
    const heading = document.getElementById('sectionHeading');
    if (heading) heading.textContent = sectionTitles[name] || 'Dashboard';
    closeSidebar();

    const loaders = {
      dashboard: loadDashboard,
      posts: () => Promise.all([loadCategories(), loadPosts()]),
      categories: loadCategories,
      seo: loadSeo,
      media: loadMedia,
      users: loadUsers,
      settings: loadSettings,
    };
    if (loaders[name]) loaders[name]().catch((err) => showToast(err.message, true));
  }

  document.querySelectorAll('[data-section]').forEach((btn) => {
    btn.addEventListener('click', () => switchSection(btn.dataset.section));
  });
  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => switchSection(btn.dataset.jump));
  });

  document.getElementById('logoutBtn')?.addEventListener('click', async () => {
    await sb.auth.signOut();
    window.location.replace('login.html');
  });

  async function loadDashboard() {
    const [postsRes, pubRes, catRes, seoRes, mediaRes] = await Promise.all([
      sb.from('posts').select('id, title, status, updated_at', { count: 'exact' }).order('updated_at', { ascending: false }).limit(5),
      sb.from('posts').select('id', { count: 'exact', head: true }).eq('status', 'published'),
      sb.from('categories').select('id', { count: 'exact', head: true }),
      sb.from('seo_metadata').select('id', { count: 'exact', head: true }),
      sb.from('media').select('id', { count: 'exact', head: true }),
    ]);
    if (postsRes.error) throw postsRes.error;

    document.getElementById('statPostsPub').textContent = pubRes.count ?? 0;
    document.getElementById('statPostsTotal').textContent = `${postsRes.count ?? 0} total`;
    document.getElementById('statCategories').textContent = catRes.count ?? 0;
    document.getElementById('statSeo').textContent = seoRes.count ?? 0;
    document.getElementById('statMedia').textContent = mediaRes.count ?? 0;

    const postsEl = document.getElementById('dashRecentPosts');
    const rows = postsRes.data || [];
    postsEl.innerHTML = rows.length
      ? rows.map((p) => `<div class="cf-list-item"><span>${esc(p.title)}</span><small>${esc(p.status)}</small></div>`).join('')
      : '<p class="cf-muted">No posts yet.</p>';
  }

  async function loadCategories() {
    const { data, error } = await sb.from('categories').select('*').order('name', { ascending: true });
    if (error) throw error;
    const rows = data || [];

    const select = document.getElementById('postCategory');
    if (select) {
      const curr = select.value;
      select.innerHTML = '<option value="">Uncategorized</option>' +
        rows.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
      select.value = curr;
    }

    const tbody = document.getElementById('categoriesTableBody');
    tbody.innerHTML = rows.length ? rows.map((c) => `
      <tr>
        <td>${esc(c.name)}</td>
        <td><code>${esc(c.slug)}</code></td>
        <td>${esc(c.description || '')}</td>
        <td><button type="button" class="cf-btn cf-btn-danger cf-btn-sm" data-del-cat="${c.id}">Delete</button></td>
      </tr>`).join('') : '<tr><td colspan="4" class="cf-muted">No categories yet.</td></tr>';

    tbody.querySelectorAll('[data-del-cat]').forEach((b) => {
      b.addEventListener('click', async () => {
        const { error: delErr } = await sb.from('categories').delete().eq('id', Number(b.dataset.delCat));
        if (delErr) return showToast(delErr.message, true);
        showToast('Category deleted.');
        loadCategories();
      });
    });
  }

  async function loadPosts() {
    const { data, error } = await sb
      .from('posts')
      .select('id, title, slug, status, updated_at, categories(name)')
      .order('updated_at', { ascending: false });
    if (error) throw error;
    const rows = data || [];

    const tbody = document.getElementById('postsTableBody');
    tbody.innerHTML = rows.length ? rows.map((p) => `
      <tr>
        <td><strong>${esc(p.title)}</strong><br><small class="cf-muted">/${esc(p.slug)}</small></td>
        <td>${esc(p.categories?.name || 'Uncategorized')}</td>
        <td>${esc(p.status)}</td>
        <td>${esc((p.updated_at || '').slice(0, 16).replace('T', ' '))}</td>
        <td>
          <button type="button" class="cf-btn cf-btn-ghost cf-btn-sm" data-edit-post="${p.id}">Edit</button>
          <button type="button" class="cf-btn cf-btn-danger cf-btn-sm" data-del-post="${p.id}">Delete</button>
        </td>
      </tr>`).join('') : '<tr><td colspan="5" class="cf-muted">No posts found.</td></tr>';

    tbody.querySelectorAll('[data-edit-post]').forEach((b) => {
      b.addEventListener('click', async () => {
        const { data: p, error: getErr } = await sb.from('posts').select('*').eq('id', Number(b.dataset.editPost)).single();
        if (getErr) return showToast(getErr.message, true);
        document.getElementById('postId').value = p.id;
        document.getElementById('postTitle').value = p.title || '';
        document.getElementById('postSlug').value = p.slug || '';
        document.getElementById('postCategory').value = p.category_id || '';
        document.getElementById('postStatus').value = p.status || 'draft';
        document.getElementById('postExcerpt').value = p.excerpt || '';
        document.getElementById('postContent').value = p.content || '';
        document.getElementById('postSeoTitle').value = p.seo_title || '';
        document.getElementById('postSeoDesc').value = p.seo_description || '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    tbody.querySelectorAll('[data-del-post]').forEach((b) => {
      b.addEventListener('click', async () => {
        const { error: delErr } = await sb.from('posts').delete().eq('id', Number(b.dataset.delPost));
        if (delErr) return showToast(delErr.message, true);
        showToast('Post deleted.');
        loadPosts();
      });
    });
  }

  document.getElementById('resetPostBtn')?.addEventListener('click', () => {
    document.getElementById('postForm').reset();
    document.getElementById('postId').value = '';
  });

  document.getElementById('postForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = Number(document.getElementById('postId').value || 0);
    const title = document.getElementById('postTitle').value.trim();
    const status = document.getElementById('postStatus').value;
    const payload = {
      title,
      slug: slugify(document.getElementById('postSlug').value.trim() || title),
      category_id: document.getElementById('postCategory').value ? Number(document.getElementById('postCategory').value) : null,
      status,
      excerpt: document.getElementById('postExcerpt').value.trim() || null,
      content: document.getElementById('postContent').value,
      seo_title: document.getElementById('postSeoTitle').value.trim() || null,
      seo_description: document.getElementById('postSeoDesc').value.trim() || null,
      author_id: currentProfile?.id || null,
      updated_at: new Date().toISOString(),
    };
    if (status === 'published') payload.published_at = new Date().toISOString();

    const { error } = id > 0
      ? await sb.from('posts').update(payload).eq('id', id)
      : await sb.from('posts').insert(payload);

    if (error) return showToast(error.message, true);
    showToast('Post saved to Supabase.');
    document.getElementById('postForm').reset();
    document.getElementById('postId').value = '';
    loadPosts();
  });

  document.getElementById('categoryForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('catName').value.trim();
    const { error } = await sb.from('categories').insert({
      name,
      slug: slugify(document.getElementById('catSlug').value.trim() || name),
      description: document.getElementById('catDesc').value.trim() || null,
    });
    if (error) return showToast(error.message, true);
    e.target.reset();
    showToast('Category created.');
    loadCategories();
  });

  async function loadSeo() {
    const { data, error } = await sb.from('seo_metadata').select('*').order('page_path', { ascending: true });
    if (error) throw error;
    const rows = data || [];
    document.getElementById('seoTableBody').innerHTML = rows.length ? rows.map((s) => `
      <tr>
        <td><code>${esc(s.page_path)}</code></td>
        <td>${esc(s.meta_title)}</td>
        <td>${esc(s.robots)}</td>
        <td><button type="button" class="cf-btn cf-btn-danger cf-btn-sm" data-del-seo="${s.id}">Delete</button></td>
      </tr>`).join('') : '<tr><td colspan="4" class="cf-muted">No SEO entries yet.</td></tr>';

    document.querySelectorAll('[data-del-seo]').forEach((b) => {
      b.addEventListener('click', async () => {
        const { error: delErr } = await sb.from('seo_metadata').delete().eq('id', Number(b.dataset.delSeo));
        if (delErr) return showToast(delErr.message, true);
        showToast('SEO entry deleted.');
        loadSeo();
      });
    });
  }

  document.getElementById('seoForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const { error } = await sb.from('seo_metadata').upsert({
      page_path: document.getElementById('seoPath').value.trim(),
      robots: document.getElementById('seoRobots').value.trim() || 'index, follow',
      meta_title: document.getElementById('seoTitle').value.trim(),
      meta_description: document.getElementById('seoDesc').value.trim() || null,
      canonical_url: document.getElementById('seoCanonical').value.trim() || null,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'page_path' });
    if (error) return showToast(error.message, true);
    e.target.reset();
    showToast('SEO metadata saved.');
    loadSeo();
  });

  async function loadMedia() {
    const { data, error } = await sb.from('media').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    const rows = data || [];
    const grid = document.getElementById('mediaGrid');
    grid.innerHTML = rows.length ? rows.map((m) => `
      <div class="cf-media-card">
        <img src="${esc(m.public_url)}" alt="${esc(m.alt_text || m.original_name)}">
        <div class="cf-media-meta">
          <span title="${esc(m.public_url)}">${esc(m.original_name)}</span>
          <button type="button" class="cf-btn cf-btn-danger cf-btn-sm" data-del-media="${m.id}" data-path="${esc(m.storage_path)}">&times;</button>
        </div>
      </div>`).join('') : '<p class="cf-muted">No media uploaded yet.</p>';

    grid.querySelectorAll('[data-del-media]').forEach((b) => {
      b.addEventListener('click', async () => {
        await sb.storage.from('cms-media').remove([b.dataset.path]);
        const { error: delErr } = await sb.from('media').delete().eq('id', Number(b.dataset.delMedia));
        if (delErr) return showToast(delErr.message, true);
        showToast('Media deleted.');
        loadMedia();
      });
    });
  }

  document.getElementById('mediaForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fileInput = document.getElementById('mediaFile');
    const file = fileInput.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return showToast('Max file size is 5 MB.', true);

    const ext = (file.name.split('.').pop() || 'png').toLowerCase().replace(/[^a-z0-9]/g, '');
    const storagePath = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { error: upErr } = await sb.storage.from('cms-media').upload(storagePath, file, { upsert: false });
    if (upErr) return showToast(upErr.message, true);

    const { data: pub } = sb.storage.from('cms-media').getPublicUrl(storagePath);
    const { error: dbErr } = await sb.from('media').insert({
      original_name: file.name,
      storage_path: storagePath,
      public_url: pub.publicUrl,
      mime_type: file.type || 'image/png',
      size_bytes: file.size,
      alt_text: document.getElementById('mediaAlt').value.trim() || null,
      uploaded_by: currentProfile?.id || null,
    });
    if (dbErr) return showToast(dbErr.message, true);
    e.target.reset();
    showToast('Media uploaded to Supabase Storage.');
    loadMedia();
  });

  async function loadUsers() {
    const { data, error } = await sb.from('profiles').select('*').order('created_at', { ascending: true });
    if (error) throw error;
    const rows = data || [];
    document.getElementById('usersTableBody').innerHTML = rows.map((u) => `
      <tr>
        <td>${esc(u.display_name)}</td>
        <td>${esc(u.email)}</td>
        <td>${esc(u.role)}</td>
        <td>${esc((u.created_at || '').slice(0, 10))}</td>
        <td>${currentProfile?.role === 'administrator' && u.id !== currentProfile.id
          ? `<button type="button" class="cf-btn cf-btn-ghost cf-btn-sm" data-toggle-role="${u.id}" data-next="${u.role === 'administrator' ? 'editor' : 'administrator'}">Make ${u.role === 'administrator' ? 'Editor' : 'Admin'}</button>`
          : '<small class="cf-muted">—</small>'}</td>
      </tr>`).join('');

    document.querySelectorAll('[data-toggle-role]').forEach((b) => {
      b.addEventListener('click', async () => {
        const { error: upErr } = await sb.from('profiles').update({ role: b.dataset.next }).eq('id', b.dataset.toggleRole);
        if (upErr) return showToast(upErr.message, true);
        showToast('User role updated.');
        loadUsers();
      });
    });
  }

  document.getElementById('changePasswordForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const newPass = document.getElementById('newPass').value;
    const confirmPass = document.getElementById('confirmPass').value;
    if (newPass !== confirmPass) return showToast('Passwords do not match.', true);

    const { error } = await sb.auth.updateUser({ password: newPass });
    if (error) return showToast(error.message, true);
    e.target.reset();
    showToast('Password updated successfully.');
  });

  async function loadSettings() {
    const { data, error } = await sb.from('site_settings').select('*');
    if (error) throw error;
    const map = {};
    for (const r of data || []) map[r.setting_key] = r.setting_value;
    document.getElementById('setSiteTitle').value = map.site_title || '';
    document.getElementById('setSiteUrl').value = map.site_url || '';
    document.getElementById('setTagline').value = map.site_tagline || '';
    document.getElementById('setEmail').value = map.contact_email || '';
    document.getElementById('setPhone').value = map.contact_phone || '';
    document.getElementById('setAddress').value = map.business_address || '';
  }

  document.getElementById('settingsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pairs = [
      ['site_title', document.getElementById('setSiteTitle').value.trim()],
      ['site_url', document.getElementById('setSiteUrl').value.trim()],
      ['site_tagline', document.getElementById('setTagline').value.trim()],
      ['contact_email', document.getElementById('setEmail').value.trim()],
      ['contact_phone', document.getElementById('setPhone').value.trim()],
      ['business_address', document.getElementById('setAddress').value.trim()],
    ].map(([setting_key, setting_value]) => ({ setting_key, setting_value, updated_at: new Date().toISOString() }));

    const { error } = await sb.from('site_settings').upsert(pairs, { onConflict: 'setting_key' });
    if (error) return showToast(error.message, true);
    showToast('Site settings saved.');
  });

  // Boot Supabase session
  (async function boot() {
    const { data } = await sb.auth.getSession();
    const session = data?.session;
    if (!session) {
      window.location.replace('login.html');
      return;
    }

    const { data: prof } = await sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
    currentProfile = prof || { id: session.user.id, display_name: session.user.email, role: 'editor' };
    document.getElementById('currentUserLabel').textContent = `${currentProfile.display_name} (${currentProfile.role})`;

    loadDashboard().catch((err) => showToast(err.message, true));
  })();
})();
