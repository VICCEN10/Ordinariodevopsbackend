const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());


app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok-v2',
    message: 'Nueva versión desplegada con Render + GHCR 🚀',
    env: process.env.NODE_ENV || 'dev',
    time: new Date().toISOString()
  });
});

let items = [
  { id: 1, name: 'Item inicial', done: false }
];


app.get('/api/items', (req, res) => {
  res.json(items);
});


app.post('/api/items', (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'name es requerido' });
  }

  const newItem = {
    id: items.length + 1,
    name,
    done: false
  };

  items.push(newItem);
  res.status(201).json(newItem);
});


app.put('/api/items/:id/done', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Item no encontrado' });
  }

  item.done = true;
  res.json(item);
});

app.listen(PORT, () => {
  console.log(`🚀 API escuchando en puerto ${PORT}`);
});
