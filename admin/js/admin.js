(function () {
  'use strict';

  const API_BASE = '/api';
  let csrfToken = '';
  let currentUser = null;

  function esc(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  async function apiFetch(path, options = {}) {
    const opts = {
      credentials: 'same-origin',
      headers: Object.assign({}, options.headers || {}),
      ...options,
    };

    if (opts.method && !['GET', 'HEAD', 'OPTIONS'].includes(opts.method.toUpperCase()) && csrfToken) {
      opts.headers['X-CSRF-Token'] = csrfToken;
    }

    const res = await fetch(`${API_BASE}/${path}`, opts);
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error('Node.js CMS server is not running (expected JSON response). Start with: npm start');
    }
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  }

  function showToast(msg, isError = false) {
    const el = document.getElementById('globalToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle('is-error', isError);
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => { el.hidden = true; }, 4000);
  }

  // --- LOGIN PAGE ---
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    const toggleBtn = document.getElementById('togglePassBtn');
    const passInput = document.getElementById('loginPassword');
    const alertBox = document.getElementById('loginAlert');

    if (toggleBtn && passInput) {
      toggleBtn.addEventListener('click', () => {
        const show = passInput.type === 'password';
        passInput.type = show ? 'text' : 'password';
        toggleBtn.textContent = show ? 'Hide' : 'Show';
      });
    }

    apiFetch('auth/session').then((data) => {
      csrfToken = data.csrf_token || '';
      if (data.authenticated) {
        window.location.replace('index.html');
      }
    }).catch((err) => {
      if (alertBox) {
        alertBox.textContent = err.message;
        alertBox.hidden = false;
      }
    });

    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (alertBox) alertBox.hidden = true;
      const username = document.getElementById('loginUsername').value.trim();
      const password = document.getElementById('loginPassword').value;
      const btn = document.getElementById('loginSubmitBtn');
      btn.disabled = true;
      try {
        const data = await apiFetch('auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password }),
        });
        csrfToken = data.csrf_token || csrfToken;
        window.location.replace('index.html');
      } catch (err) {
        if (alertBox) {
          alertBox.textContent = err.message;
          alertBox.hidden = false;
        }
      } finally {
        btn.disabled = false;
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
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const open = !sidebar.classList.contains('is-open');
      sidebar.classList.toggle('is-open', open);
      if (backdrop) backdrop.hidden = !open;
    });
  }
  if (backdrop) backdrop.addEventListener('click', closeSidebar);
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
    try {
      await apiFetch('auth/logout', { method: 'POST' });
    } finally {
      window.location.replace('login.html');
    }
  });

  async function loadDashboard() {
    const data = await apiFetch('dashboard');
    const c = data.counts;
    document.getElementById('statPostsPub').textContent = c.posts_published;
    document.getElementById('statPostsTotal').textContent = `${c.posts_total} total`;
    document.getElementById('statCategories').textContent = c.categories_total;
    document.getElementById('statSeo').textContent = c.seo_total;
    document.getElementById('statMedia').textContent = c.media_total;

    const postsEl = document.getElementById('dashRecentPosts');
    postsEl.innerHTML = data.recent_posts.length
      ? data.recent_posts.map((p) => `<div class="cf-list-item"><span>${esc(p.title)}</span><small>${esc(p.status)}</small></div>`).join('')
      : '<p class="cf-muted">No posts yet.</p>';

    const actEl = document.getElementById('dashRecentActivity');
    actEl.innerHTML = data.recent_activity.length
      ? data.recent_activity.map((a) => `<div class="cf-list-item"><span>${esc(a.action)}: ${esc(a.details || '')}</span><small>${esc(a.username || 'system')}</small></div>`).join('')
      : '<p class="cf-muted">No recent activity.</p>';
  }

  async function loadCategories() {
    const data = await apiFetch('categories');
    const select = document.getElementById('postCategory');
    if (select) {
      const current = select.value;
      select.innerHTML = '<option value="">Uncategorized</option>' +
        data.categories.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
      select.value = current;
    }
    const tbody = document.getElementById('categoriesTableBody');
    if (tbody) {
      tbody.innerHTML = data.categories.map((c) => `
        <tr>
          <td>${esc(c.name)}</td>
          <td><code>${esc(c.slug)}</code></td>
          <td>${c.post_count}</td>
          <td><button type="button" class="cf-btn cf-btn-danger cf-btn-sm" data-del-cat="${c.id}">Delete</button></td>
        </tr>`).join('');
      tbody.querySelectorAll('[data-del-cat]').forEach((b) => {
        b.addEventListener('click', async () => {
          await apiFetch(`categories?id=${b.dataset.delCat}`, { method: 'DELETE' });
          showToast('Category deleted.');
          loadCategories();
        });
      });
    }
  }

  async function loadPosts() {
    const data = await apiFetch('posts');
    const tbody = document.getElementById('postsTableBody');
    tbody.innerHTML = data.posts.length ? data.posts.map((p) => `
      <tr>
        <td><strong>${esc(p.title)}</strong><br><small class="cf-muted">/${esc(p.slug)}</small></td>
        <td>${esc(p.category_name || 'Uncategorized')}</td>
        <td>${esc(p.status)}</td>
        <td>${esc(p.updated_at)}</td>
        <td>
          <button type="button" class="cf-btn cf-btn-ghost cf-btn-sm" data-edit-post="${p.id}">Edit</button>
          <button type="button" class="cf-btn cf-btn-danger cf-btn-sm" data-del-post="${p.id}">Delete</button>
        </td>
      </tr>`).join('') : '<tr><td colspan="5" class="cf-muted">No posts found.</td></tr>';

    tbody.querySelectorAll('[data-edit-post]').forEach((b) => {
      b.addEventListener('click', async () => {
        const res = await apiFetch(`posts?id=${b.dataset.editPost}`);
        const p = res.post;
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
        await apiFetch(`posts?id=${b.dataset.delPost}`, { method: 'DELETE' });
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
    const payload = {
      id: Number(document.getElementById('postId').value || 0),
      title: document.getElementById('postTitle').value.trim(),
      slug: document.getElementById('postSlug').value.trim(),
      category_id: document.getElementById('postCategory').value || null,
      status: document.getElementById('postStatus').value,
      excerpt: document.getElementById('postExcerpt').value.trim(),
      content: document.getElementById('postContent').value,
      seo_title: document.getElementById('postSeoTitle').value.trim(),
      seo_description: document.getElementById('postSeoDesc').value.trim(),
    };
    const res = await apiFetch('posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    showToast(res.published_file ? `Published to ${res.published_file}` : 'Post saved.');
    document.getElementById('postForm').reset();
    document.getElementById('postId').value = '';
    loadPosts();
  });

  document.getElementById('categoryForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await apiFetch('categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: document.getElementById('catName').value.trim(),
        slug: document.getElementById('catSlug').value.trim(),
        description: document.getElementById('catDesc').value.trim(),
      }),
    });
    e.target.reset();
    showToast('Category created.');
    loadCategories();
  });

  async function loadSeo() {
    const data = await apiFetch('seo');
    document.getElementById('seoTableBody').innerHTML = data.seo.length ? data.seo.map((s) => `
      <tr>
        <td><code>${esc(s.page_path)}</code></td>
        <td>${esc(s.meta_title)}</td>
        <td>${esc(s.robots)}</td>
        <td><button type="button" class="cf-btn cf-btn-danger cf-btn-sm" data-del-seo="${s.id}">Delete</button></td>
      </tr>`).join('') : '<tr><td colspan="4" class="cf-muted">No custom SEO records yet.</td></tr>';
    document.querySelectorAll('[data-del-seo]').forEach((b) => {
      b.addEventListener('click', async () => {
        await apiFetch(`seo?id=${b.dataset.delSeo}`, { method: 'DELETE' });
        showToast('SEO entry deleted.');
        loadSeo();
      });
    });
  }

  document.getElementById('seoForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await apiFetch('seo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        page_path: document.getElementById('seoPath').value.trim(),
        robots: document.getElementById('seoRobots').value.trim(),
        meta_title: document.getElementById('seoTitle').value.trim(),
        meta_description: document.getElementById('seoDesc').value.trim(),
        canonical_url: document.getElementById('seoCanonical').value.trim(),
      }),
    });
    e.target.reset();
    showToast('SEO metadata saved.');
    loadSeo();
  });

  async function loadMedia() {
    const data = await apiFetch('media');
    const grid = document.getElementById('mediaGrid');
    grid.innerHTML = data.media.length ? data.media.map((m) => `
      <div class="cf-media-card">
        <img src="../${esc(m.file_path)}" alt="${esc(m.alt_text || m.original_name)}">
        <div class="cf-media-meta">
          <span title="${esc(m.file_path)}">${esc(m.original_name)}</span>
          <button type="button" class="cf-btn cf-btn-danger cf-btn-sm" data-del-media="${m.id}">&times;</button>
        </div>
      </div>`).join('') : '<p class="cf-muted">No media uploaded yet.</p>';

    grid.querySelectorAll('[data-del-media]').forEach((b) => {
      b.addEventListener('click', async () => {
        await apiFetch(`media?id=${b.dataset.delMedia}`, { method: 'DELETE' });
        showToast('Media deleted.');
        loadMedia();
      });
    });
  }

  document.getElementById('mediaForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData();
    const fileInput = document.getElementById('mediaFile');
    if (!fileInput.files.length) return;
    formData.append('file', fileInput.files[0]);
    formData.append('alt_text', document.getElementById('mediaAlt').value.trim());
    await apiFetch('media', { method: 'POST', body: formData });
    e.target.reset();
    showToast('Media uploaded.');
    loadMedia();
  });

  async function loadUsers() {
    if (currentUser?.role !== 'administrator') {
      document.getElementById('usersTableBody').innerHTML = '<tr><td colspan="5" class="cf-muted">Administrator role required to view user list.</td></tr>';
      return;
    }
    const data = await apiFetch('users');
    document.getElementById('usersTableBody').innerHTML = data.users.map((u) => `
      <tr>
        <td>${esc(u.username)}</td>
        <td>${esc(u.email)}</td>
        <td>${esc(u.role)}</td>
        <td>${esc(u.last_login_at || 'Never')}</td>
        <td>${u.id !== currentUser.id ? `<button type="button" class="cf-btn cf-btn-danger cf-btn-sm" data-del-user="${u.id}">Remove</button>` : '<small class="cf-muted">Active</small>'}</td>
      </tr>`).join('');
    document.querySelectorAll('[data-del-user]').forEach((b) => {
      b.addEventListener('click', async () => {
        await apiFetch(`users?id=${b.dataset.delUser}`, { method: 'DELETE' });
        showToast('User removed.');
        loadUsers();
      });
    });
  }

  document.getElementById('changePasswordForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await apiFetch('auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          current_password: document.getElementById('currPass').value,
          new_password: document.getElementById('newPass').value,
        }),
      });
      e.target.reset();
      document.getElementById('passwordNoticeBanner').hidden = true;
      showToast('Password updated successfully.');
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById('userForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await apiFetch('users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: document.getElementById('usrName').value.trim(),
          email: document.getElementById('usrEmail').value.trim(),
          display_name: document.getElementById('usrDisplay').value.trim(),
          role: document.getElementById('usrRole').value,
          password: document.getElementById('usrPass').value,
        }),
      });
      e.target.reset();
      showToast('User created.');
      loadUsers();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  async function loadSettings() {
    if (currentUser?.role !== 'administrator') return;
    const data = await apiFetch('settings');
    const s = data.settings || {};
    document.getElementById('setSiteTitle').value = s.site_title || '';
    document.getElementById('setSiteUrl').value = s.site_url || '';
    document.getElementById('setTagline').value = s.site_tagline || '';
    document.getElementById('setEmail').value = s.contact_email || '';
    document.getElementById('setPhone').value = s.contact_phone || '';
    document.getElementById('setAddress').value = s.business_address || '';
  }

  document.getElementById('settingsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await apiFetch('settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        site_title: document.getElementById('setSiteTitle').value.trim(),
        site_url: document.getElementById('setSiteUrl').value.trim(),
        site_tagline: document.getElementById('setTagline').value.trim(),
        contact_email: document.getElementById('setEmail').value.trim(),
        contact_phone: document.getElementById('setPhone').value.trim(),
        business_address: document.getElementById('setAddress').value.trim(),
      }),
    });
    showToast('Settings saved.');
  });

  // Boot session
  apiFetch('auth/session').then((data) => {
    csrfToken = data.csrf_token || '';
    if (!data.authenticated) {
      window.location.replace('login.html');
      return;
    }
    currentUser = data.user;
    document.getElementById('currentUserLabel').textContent = `${currentUser.display_name} (${currentUser.role})`;
    if (currentUser.must_change_password) {
      document.getElementById('passwordNoticeBanner').hidden = false;
    }
    loadDashboard().catch((err) => showToast(err.message, true));
  }).catch(() => {
    window.location.replace('login.html');
  });
})();
