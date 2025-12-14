const express = require('express');
const cors = require('cors');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const estudiantes = [
    { id: 1, nombre: "Andres", apellido: "Perez" },
    { id: 2, nombre: "Sandy", apellido: "Gomez" },
    { id: 3, nombre: "Stanly", apellido: "Lopez" }
];

app.get('/usuarios', (req, res) => {
    res.json(estudiantes);
});

app.post('/usuarios', (req, res) => {
    const { nombre, apellido } = req.body;
    if (!nombre || !apellido) {
        return res.status(400).json({ error: 'Nombre y apellido son requeridos' });
    }
    const nuevoUsuario = {
        id: estudiantes.length > 0 ? Math.max(...estudiantes.map(e => e.id)) + 1 : 1,
        nombre,
        apellido
    };
    estudiantes.push(nuevoUsuario);
    res.status(201).json(nuevoUsuario);
});

app.listen(port, () => {
    console.log(`Usuarios-service escuchando en http://localhost:${port}`);
});
