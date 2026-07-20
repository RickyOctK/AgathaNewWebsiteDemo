const fs = require('fs');
const path = require('path');
const SQL_DIR = path.join(__dirname, '..', 'sql');
const OUT_DIR = path.join(__dirname, '..', 'src', 'data');
fs.mkdirSync(OUT_DIR, { recursive: true });

function parseAllRows(sql) {
  const all = []; let pos = 0;
  while (true) {
    const ins = sql.indexOf('INSERT INTO', pos); if (ins === -1) break;
    const val = sql.indexOf('VALUES', ins); if (val === -1) break;
    let tail = sql.substring(val + 6).trim();
    let d = 0, cur = '', str = false, esc = false, end = val + 6;
    for (let i = 0; i < tail.length; i++) {
      const c = tail[i]; end++;
      if (esc) { cur += c; esc = false; continue; }
      if (c === '\\' && str) { esc = true; cur += c; continue; }
      if (c === "'") { str = !str; cur += c; continue; }
      if (!str) {
        if (c === '(') { if (d === 0) cur = ''; d++; continue; }
        if (c === ')') { d--; if (d === 0) { const cs = parseCSV(cur); if (cs.length > 2) all.push(cs); cur = ''; continue; } cur += c; continue; }
      }
      if (d > 0) cur += c; else if (c === ';') break;
    }
    pos = end; if (pos >= sql.length) break;
  }
  return all;
}
function parseCSV(s) {
  const cs = []; let cur = '', str = false, esc = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (esc) { cur += c; esc = false; continue; }
    if (c === '\\' && str) { esc = true; cur += c; continue; }
    if (c === "'") { str = !str; cur += c; continue; }
    if (c === ',' && !str) { cs.push(cln(cur.trim())); cur = ''; } else cur += c;
  }
  if (cur.trim()) cs.push(cln(cur.trim()));
  return cs;
}
function cln(v) {
  if (!v || v === 'NULL') return null; v = v.trim();
  if (v.startsWith("'") && v.endsWith("'")) { v = v.slice(1, -1).replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\r/g, '\r').replace(/\\t/g, '\t').replace(/\\\\/g, '\\'); }
  return v;
}
function read(n) { return parseAllRows(fs.readFileSync(path.join(SQL_DIR, n), 'utf8')); }
function de(t) { if (!t) return t; return t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"'); }
function fixUrl(u) { if (!u) return u; u = u.replace(/^['"]|['"]$/g, ''); u = u.replace(/https?:\/\/agatharetnosari\.com\/wp-content\/uploads\//, '/images/'); u = u.replace(/https?:\/\/agatharetnosari\.com\//, '/'); return u; }

console.log('Parsing...');
const pRows = read('wp_posts.sql'); const mRows = read('wp_postmeta.sql'); const tRows = read('wp_terms.sql'); const txRows = read('wp_term_taxonomy.sql'); const rRows = read('wp_term_relationships.sql');
const pm = {}; for (const r of mRows) { if (r.length < 4) continue; const pid = String(r[1]); if (!pm[pid]) pm[pid] = {}; pm[pid][r[2]] = r[3] || ''; }
const tm = {}; for (const r of tRows) { if (r.length < 3) continue; tm[r[0]] = { id: parseInt(r[0]), name: de(r[1]), slug: r[2] }; }
const ttToTerm = {}; for (const r of txRows) { if (r.length < 3) continue; if (tm[r[1]]) { tm[r[1]].taxonomy = r[2]; ttToTerm[r[0]] = r[1]; } }
const pt = {}; for (const r of rRows) { if (r.length < 2) continue; const pid = String(r[0]); if (!pt[pid]) pt[pid] = []; pt[pid].push(parseInt(r[1])); }
const attGuid = {}; for (const r of pRows) { if (r.length >= 21 && r[20]==='attachment' && r[18]) attGuid[String(r[0])] = fixUrl(String(r[18])); }
const skip = new Set(['revision','nav_menu_item','custom_css','customize_changeset','attachment','e-landing-page','elementor_library','oembed_cache','wp_global_styles','wp_template','wp_template_part','wp_navigation']);
const all = [];
for (const r of pRows) {
  if (r.length < 21 || r[7] !== 'publish') continue;
  const ptype = r[20]; if (!ptype || skip.has(ptype)) continue;
  const pid = String(r[0]), meta = pm[pid] || {}, rts = pt[pid] || [];
  const cats = []; for (const ttId of rts) { const tid = ttToTerm[ttId], t = tm[tid]; if (t && t.taxonomy==='category') cats.push({id:t.id,name:t.name,slug:t.slug}); }
  let fi = null; const tid = meta._thumbnail_id; if (tid && tid!=='0') { fi = attGuid[tid] || null; }
  const title = de(r[5])||''; if (!title||title.length<3||title.startsWith('http')) continue;
  const content = (r[4]||'').replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\n/g, '\n').replace(/\\r/g, '').replace(/\\\\/g, '\\');
  const contentFixed = fixUrl(content);
  const excerpt = (r[6]||'').replace(/<[^>]+>/g,'').replace(/\\n/g,' ').replace(/\\r/g,'').replace(/\\"/g,'"').replace(/\\'/g,"'").replace(/\\\\/g,'\\').substring(0,250).trim();
  all.push({id:parseInt(pid),title:de(title),slug:r[11]||'',date:r[2]||'',excerpt,content:contentFixed,type:ptype,categories:cats,featuredImage:fi});
}
const blog = all.filter(p=>p.type==='post').sort((a,b)=>new Date(b.date).getTime()-new Date(a.date).getTime());
console.log(`blog: ${blog.length} w/img: ${blog.filter(p=>p.featuredImage).length}`);
fs.writeFileSync(path.join(OUT_DIR,'posts.json'),JSON.stringify(blog,null,2));
fs.writeFileSync(path.join(OUT_DIR,'pages.json'),JSON.stringify(all.filter(p=>p.type==='page'),null,2));
const cm={}; for(const p of blog) for(const c of p.categories){if(!cm[c.id])cm[c.id]={...c,count:0};cm[c.id].count++;}
fs.writeFileSync(path.join(OUT_DIR,'categories.json'),JSON.stringify(Object.values(cm),null,2));
console.log('Cat[0]:', blog[0]?.categories[0]?.name);
console.log('Excerpt:', blog[0]?.excerpt?.substring(0,100));
console.log('Done');
