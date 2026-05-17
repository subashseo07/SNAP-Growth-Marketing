/**
 * SNAP Growth Marketing — Admin JS
 * Shared utilities, auth, localStorage management
 */

/* ── AUTH ──────────────────────────────────────────── */
function requireAuth(){
  if(sessionStorage.getItem('snap_admin')!=='1'){
    window.location.href='index.html';
  }
}

/* ── POSTS CRUD ────────────────────────────────────── */
function getPosts(){
  try{ return JSON.parse(localStorage.getItem('snap_blog_posts')||'[]'); }
  catch(e){ return []; }
}
function savePosts(posts){
  localStorage.setItem('snap_blog_posts', JSON.stringify(posts));
}
function savePost(post){
  const posts = getPosts();
  const idx = posts.findIndex(p=>p.id===post.id);
  if(idx>-1) posts[idx]=post;
  else posts.unshift(post);
  savePosts(posts);
}
function deletePost(id){
  savePosts(getPosts().filter(p=>p.id!==id));
}

/* ── HELPERS ───────────────────────────────────────── */
function slugify(str){
  return str.toLowerCase().trim()
    .replace(/[^\w\s-]/g,'')
    .replace(/\s+/g,'-')
    .replace(/-+/g,'-')
    .substring(0,80);
}
function formatDate(d){
  if(!d) return '-';
  const dt = new Date(d);
  if(isNaN(dt)) return d;
  return dt.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
}
function catColor(cat){
  const map={
    'Web Design':'#0055cc','SEO Tips':'#22c55e','Digital Marketing':'#f97316',
    'Social Media':'#ec4899','Ecommerce':'#8b5cf6','Business Growth':'#06b6d4',
    'Case Study':'#eab308','Company News':'#ef4444','Web Development':'#10b981',
    'Branding':'#a78bfa','General':'#64748b'
  };
  return map[cat]||'#0055cc';
}
function showToast(msg, type='success'){
  const t = document.getElementById('toast');
  if(!t) return;
  t.textContent = msg;
  t.className = `toast toast-${type} show`;
  setTimeout(()=>t.className='toast',3000);
}
