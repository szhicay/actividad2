const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/testdb';
mongoose.connect(MONGO_URI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error al conectar a Mongo:', err));

// Definición del modelo
const User = mongoose.model('User', new mongoose.Schema({
  name: String,
  email: String
}));

// Precarga de datos de ejemplo (si no existen)
async function seedData() {
  const count = await User.countDocuments();
  if (count === 0) {
    await User.insertMany([
      { name: 'Juan Pérez', email: 'juan@example.com' },
      { name: 'María García', email: 'maria@example.com' },
      { name: 'Carlos Ruiz', email: 'carlos@example.com' },
    ]);
    console.log(' Datos iniciales insertados');
  }
}
seedData();

// =====================
//     RUTAS API
// =====================

// Obtener todos los usuarios
app.get('/api/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Crear un usuario nuevo
app.post('/api/users', async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Datos incompletos' });
  const newUser = new User({ name, email });
  await newUser.save();
  res.status(201).json(newUser);
});

// Eliminar un usuario
app.delete('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  await User.findByIdAndDelete(id);
  res.json({ message: 'Usuario eliminado' });
});

app.listen(3000, () => console.log('Backend ejecutándose en puerto 3000'));
