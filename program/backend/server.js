/**
 * @file server.js
 * @description Servidor para la aplicación Tec-Preguntados.
 * Maneja la lógica de selección de preguntas y persistencia de resultados.
 * @author [Hernán Funes R.]
 * @date 8 de marzo, 2026
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// --- Configuración de Middleware ---
app.use(cors());
app.use(express.json());

// --- Configuración de Archivos de Datos ---
const DATA_DIR = path.join(__dirname, 'data');
const QUESTIONS_FILE = path.join(DATA_DIR, 'questions.json');
const RESULTS_FILE = path.join(DATA_DIR, 'results.json');

// Asegurar la existencia de la carpeta y archivos de datos al iniciar
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
if (!fs.existsSync(RESULTS_FILE)) fs.writeFileSync(RESULTS_FILE, JSON.stringify([]));

/**
 * Carga las preguntas del archivo JSON, las mezcla aleatoriamente
 * y retorna una selección de 10 preguntas.
 */
const getRandomQuestions = () => {
    const data = fs.readFileSync(QUESTIONS_FILE);
    const { questions } = JSON.parse(data);
    return questions.sort(() => 0.5 - Math.random()).slice(0, 10);
};

// --- Endpoints de la API ---

/**
 * POST /api/play
 * Inicia una nueva partida y retorna 10 preguntas aleatorias.
 */
app.post('/api/play', (req, res) => {
    const { playerName } = req.body;
    if (!playerName) return res.status(400).json({ error: "Name required" });
    
    const gameQuestions = getRandomQuestions();
    res.json({ playerName, questions: gameQuestions });
});

/**
 * POST /api/save-result
 * Guarda el resultado de una partida en el historial.
 */
app.post('/api/save-result', (req, res) => {
    try {
        const { name, score } = req.body;

        if (!name) {
            return res.status(400).send("Name is required");
        }

        let data = [];

        // Lectura segura del historial actual
        try {
            const fileContent = fs.readFileSync(RESULTS_FILE, 'utf8');
            data = fileContent ? JSON.parse(fileContent) : [];
        } catch (e) {
            data = [];
        }

        // Adición del nuevo registro con metadatos de fecha y estado
        data.push({
            name: name.trim(),
            score: score,
            status: score >= 6 ? 'Winner' : 'Loser',
            date: new Date().toLocaleString()
        });

        // Ordenamiento descendente para facilitar la visualización del Leaderboard
        data.sort((a, b) => b.score - a.score);

        // Guardar
        fs.writeFileSync(RESULTS_FILE, JSON.stringify(data, null, 2));
        res.json({ message: "Result saved successfully" });

    } catch (error) {
        console.error("Save error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * GET /api/history
 * Retorna la lista completa de resultados almacenados.
 */
app.get('/api/history', (req, res) => {
    try {
        const fileContent = fs.readFileSync(RESULTS_FILE, 'utf8');
        const data = fileContent ? JSON.parse(fileContent) : [];
        res.json(data);
    } catch (e) {
        res.json([]);
    }
});

// Inicio del servidor
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));