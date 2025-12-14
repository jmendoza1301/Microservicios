const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3002;

app.use(express.json());
app.use(cors());

// In-memory storage for tasks
let tareas = [
    { id: 1, descripcion: 'Hacer la tarea de desarollo de app web', usuarioId: 1 },
    { id: 2, descripcion: 'Estudiar para el examen de la ing Wendy', usuarioId: 2 }
];

// GET /tareas
app.get('/tareas', (req, res) => {
    // Optional: Filter by usuarioId if query parameter provided
    const usuarioId = req.query.usuarioId;
    if (usuarioId) {
        return res.json(tareas.filter(t => t.usuarioId == usuarioId));
    }
    res.json(tareas);
});

// POST /tareas
app.post('/tareas', (req, res) => {
    const { descripcion, usuarioId } = req.body;
    if (!descripcion || !usuarioId) {
        return res.status(400).json({ error: 'Descripción y usuarioId son requeridos' });
    }

    const nuevaTarea = {
        id: tareas.length + 1,
        descripcion,
        usuarioId
    };

    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
});

app.listen(PORT, () => {
    console.log(`Tareas Service corriendo en http://localhost:${PORT}`);
});
