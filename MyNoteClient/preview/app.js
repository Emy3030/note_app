const $ = id => document.getElementById(id);
const storageKey = 'mynotes-browser-preview-v1';
const colors = ['#e3e9dc', '#f4eddb', '#e5e0f0', '#dde7ed', '#f3dfd7', '#ecebcf'];
const categories = ['Personal', 'Lecture Notes', 'To-do Lists'];
const today = new Date();
const samples = [
  ['Small things, good days', 'A walk without my phone.\nCoffee with a friend.\nMaking time to start something new.\n\nMore of this, please.', 'Personal', false],
  ['Ideas worth keeping', 'A home for all the things I don’t want to forget.\n\nKeep it simple. Leave room for a little creativity.', 'Personal', true],
  ['Design fundamentals', 'Good design begins with a clear purpose.\n\nHierarchy, balance, contrast, and a little breathing room.', 'Lecture Notes', false],
  ['A fresh start', 'Pick up groceries\nFinish the chapter\nPlan next week\nMake something just for fun', 'To-do Lists', false],
  ['Next chapter', 'What would I try if I gave myself permission to be a beginner?\n\nStart small. Stay curious.', 'Personal', true],
  ['Learning journal', 'Today’s takeaway: write it in your own words.\n\nUnderstanding grows when you connect new ideas to things you already know.', 'Lecture Notes', false]
].map(([title, text, category, important], i) => ({id: `sample-${i}`, title, text, category, important, color: colors[i], updated: today.toISOString()}));
let notes = samples, activeFilter = 'All', editingId = null, selectedColor = colors[0], initialDraft = '';
try { const saved = JSON.parse(localStorage.getItem(storageKey)); if (Array.isArray(saved) && saved.every(n => n && typeof n.id === 'string' && typeof n.title === 'string' && typeof n.text === 'string' && colors.includes(n.color))) notes = saved; } catch { /* Use samples if storage is unavailable. */ }
const dateLabel = value => new Date(value).toLocaleDateString(undefined, {month: 'short', day: 'numeric'});
function notify(message) { $('status').textContent = message; clearTimeout(notify.timer); notify.timer = setTimeout(() => $('status').textContent = '', 3500); }
function persist(next) { try { localStorage.setItem(storageKey, JSON.stringify(next)); notes = next; return true; } catch { notify('Browser storage is unavailable. Your note is still open.'); return false; } }
function render() {
  const query = $('search').value.toLowerCase();
  const filtered = notes.filter(n => (activeFilter === 'All' || (activeFilter === 'Important' ? n.important : n.category === activeFilter)) && `${n.title} ${n.text}`.toLowerCase().includes(query));
  $('notes').replaceChildren(); $('count').textContent = `${filtered.length} ${filtered.length === 1 ? 'note' : 'notes'}`; $('list-title').textContent = activeFilter === 'All' ? 'All notes' : activeFilter;
  document.querySelectorAll('.filter').forEach(b => { b.classList.toggle('active', b.textContent === activeFilter); b.setAttribute('aria-pressed', b.textContent === activeFilter); });
  for (const n of filtered) {
    const card = document.createElement('button'); card.className = 'card'; card.style.background = n.color;
    const top = document.createElement('div'); top.className = 'card-top'; top.textContent = `${n.category || 'Personal'}${n.important ? '  ☆' : ''}`;
    const title = document.createElement('h2'); title.textContent = n.title;
    const excerpt = document.createElement('div'); excerpt.className = 'excerpt'; excerpt.textContent = n.text;
    const footer = document.createElement('footer'); footer.textContent = dateLabel(n.updated);
    card.append(top, title, excerpt, footer); card.onclick = () => openNote(n); $('notes').append(card);
  }
  if (!filtered.length) { const empty = document.createElement('div'); empty.className = 'empty'; empty.textContent = query ? 'No matching notes. Try another search.' : 'A little room for something new. Create your first note.'; $('notes').append(empty); }
}
// Only retain formatting supported by the preview; never insert stored HTML directly.
function safeFragment(html) {
  const parsed = new DOMParser().parseFromString(html, 'text/html');
  const allowed = new Set(['B','STRONG','I','EM','U','UL','OL','LI','P','DIV','BR']);
  function clean(node) { if (node.nodeType === 3) return document.createTextNode(node.textContent); const result = node.nodeType === 1 && allowed.has(node.tagName) ? document.createElement(node.tagName.toLowerCase()) : document.createDocumentFragment(); for (const child of node.childNodes) result.append(clean(child)); return result; }
  return clean(parsed.body);
}
function draft() { return JSON.stringify([$('title').value, $('content').innerHTML, $('category').value, $('important').checked, selectedColor]); }
function updateColor(color) { selectedColor = color; $('editor').style.background = color; document.querySelectorAll('.swatch').forEach(b => { b.classList.toggle('selected', b.dataset.color === color); b.setAttribute('aria-pressed', b.dataset.color === color); }); }
function openNote(note) {
  editingId = note?.id || null; $('title').value = note?.title || ''; $('category').value = note?.category || 'Personal'; $('important').checked = note?.important || false;
  $('content').replaceChildren(); if (note?.html) $('content').append(safeFragment(note.html)); else if (note) { for (const line of note.text.split('\n')) { const p = document.createElement('div'); p.textContent = line; if (!line) p.append(document.createElement('br')); $('content').append(p); } }
  $('date').textContent = dateLabel(note?.updated || today); $('delete').hidden = !note; updateColor(note?.color || colors[0]); initialDraft = draft(); $('editor').showModal(); $('title').focus();
}
function closeEditor() { if (draft() !== initialDraft && !confirm('Discard unsaved changes?')) return; $('editor').close(); }
$('cancel').onclick = closeEditor;
$('editor').addEventListener('cancel', e => { e.preventDefault(); closeEditor(); });
$('save').onclick = () => {
  const text = $('content').innerText.trim(); const title = $('title').value.trim() || text.split('\n')[0].slice(0, 60) || 'Untitled note';
  const note = {id: editingId || crypto.randomUUID(), title, text, html: $('content').innerHTML, category: $('category').value, important: $('important').checked, color: selectedColor, updated: new Date().toISOString()};
  if (persist([note, ...notes.filter(n => n.id !== note.id)])) { $('editor').close(); render(); notify('Note saved in this browser'); }
};
$('delete').onclick = () => { if (confirm('Delete this note?') && persist(notes.filter(n => n.id !== editingId))) { $('editor').close(); render(); notify('Note deleted'); } };
$('add').onclick = () => openNote(); $('search').oninput = render;
for (const category of categories) { const option = document.createElement('option'); option.textContent = category; $('category').append(option); }
for (const label of ['All', 'Important', 'Lecture Notes', 'To-do Lists']) { const b = document.createElement('button'); b.className = 'filter'; b.textContent = label; b.onclick = () => { activeFilter = label; render(); }; $('filters').append(b); }
colors.forEach((color, i) => { const b = document.createElement('button'); b.className = 'swatch'; b.dataset.color = color; b.style.background = color; b.setAttribute('aria-label', ['Sage','Cream','Lavender','Blue','Peach','Lemon'][i]); b.onclick = () => updateColor(color); $('swatches').append(b); });
document.querySelectorAll('[data-command]').forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => { $('content').focus(); document.execCommand(b.dataset.command, false); }; });
$('content').addEventListener('paste', e => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); });
$('month').textContent = today.toLocaleDateString(undefined, {month: 'long', year: 'numeric'}).toUpperCase();
for (let offset = -3; offset <= 3; offset++) { const date = new Date(today); date.setDate(date.getDate() + offset); const day = document.createElement('div'); day.className = `day${offset === 0 ? ' today' : ''}`; if (!offset) day.setAttribute('aria-current','date'); const name = document.createElement('span'); name.textContent = date.toLocaleDateString(undefined, {weekday:'short'}); const number = document.createElement('strong'); number.textContent = date.getDate(); const month = document.createElement('span'); month.textContent = date.toLocaleDateString(undefined, {month:'short'}); day.append(name, number, month); $('calendar').append(day); }
render();
