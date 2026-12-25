const API = '/api/tours';
const $ = (id) => document.getElementById(id);
const fields = ['title', 'country', 'price', 'days'];
let editingId = null;

async function request(url, options) {
  $('message').textContent = '';
  try {
    const res = await fetch(url, options);
    const data = res.status === 204 ? null : await res.json();
    if (!res.ok) {
      $('message').textContent = `${res.status}: ${data.message}`;
      return { ok: false };
    }
    return { ok: true, data };
  } catch {
    $('message').textContent = 'Server is unavailable';
    return { ok: false };
  }
}

function resetForm() {
  editingId = null;
  $('form').reset();
  $('save').textContent = 'Create';
}

function button(label, onClick) {
  const el = document.createElement('button');
  el.textContent = label;
  el.addEventListener('click', onClick);
  return el;
}

async function load() {
  const query = new URLSearchParams({ search: $('search').value });
  const result = await request(`${API}?${query}`);
  if (!result.ok) return;
  const tours = result.data;
  $('rows').replaceChildren(...tours.map((b) => {
    const tr = document.createElement('tr');
    for (const key of ['id', ...fields]) tr.insertCell().textContent = b[key];
    tr.insertCell().append(
      button('Edit', () => edit(b.id)),
      button('Delete', () => removeTour(b.id)),
    );
    return tr;
  }));
}

async function edit(id) {
  const result = await request(`${API}/${id}`);
  if (!result.ok) return;
  editingId = id;
  for (const key of fields) $(key).value = result.data[key];
  $('save').textContent = 'Update';
}

async function removeTour(id) {
  const result = await request(`${API}/${id}`, { method: 'DELETE' });
  if (result.ok && editingId === id) resetForm();
  if (result.ok) await load();
}

$('form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const body = Object.fromEntries(fields.map((key) => [key, $(key).value]));
  for (const key of ['price', 'days']) body[key] = body[key] === '' ? null : Number(body[key]);
  const result = await request(editingId ? `${API}/${editingId}` : API, {
    method: editingId ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!result.ok) return;
  resetForm();
  await load();
});

$('cancel').addEventListener('click', () => { resetForm(); $('message').textContent = ''; });
$('search').addEventListener('input', load);
load();
