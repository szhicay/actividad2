const API_URL = 'http://localhost:3000/api/users';

async function loadUsers() {
  try {
    const res = await fetch(API_URL);
    const users = await res.json();
    const list = document.getElementById('userList');
    list.innerHTML = '';
    users.forEach(u => {
      const li = document.createElement('li');
      li.innerHTML = `${u.name} (${u.email})
        <button class="delete-btn" onclick="deleteUser('${u._id}')">Eliminar</button>`;
      list.appendChild(li);
    });
  } catch (err) {
    console.error('Error al cargar usuarios:', err);
  }
}

async function addUser(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  if (!name || !email) return alert('Todos los campos son obligatorios.');

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email })
    });
    if (res.ok) {
      document.getElementById('userForm').reset();
      loadUsers();
    } else {
      alert('Error al agregar usuario.');
    }
  } catch (err) {
    console.error('Error al agregar:', err);
  }
}

async function deleteUser(id) {
  if (!confirm('¿Eliminar este usuario?')) return;
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (res.ok) loadUsers();
  } catch (err) {
    console.error('Error al eliminar:', err);
  }
}

document.getElementById('userForm').addEventListener('submit', addUser);
loadUsers();
