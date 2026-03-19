/**
 * @file App.jsx
 * @description Componente principal de la aplicación Tec-Preguntados.
 * Controla el flujo del juego, la gestión de estados globales y el cambio de temas.
 * @author [Hernán Funes R.]
 * @date 8 de marzo, 2026
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HomeScreen from './components/HomeScreen';
import TriviaCard from './components/TriviaCard';
import HistoryScreen from './components/HistoryScreen';
import './App.css';

function App() {
  // --- Estados de la Aplicación ---
  const [gameState, setGameState] = useState('HOME');  // Controla la pantalla activa: HOME, PLAYING, RESULTS, HISTORY
  const [player, setPlayer] = useState('');            // Almacena el nombre del jugador actual
  const [questions, setQuestions] = useState([]);      // Lista de 10 preguntas obtenidas del servidor
  const [currentIndex, setCurrentIndex] = useState(0); // Índice de la pregunta actual
  const [score, setScore] = useState(0);               // Contador de respuestas correctas
  const [theme, setTheme] = useState('light');         // Tema visual: light o dark

  /**
   * Efecto para sincronizar la clase del body con el tema seleccionado.
   * Permite que los estilos globales de CSS reaccionen al cambio de tema.
   */
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  // Alterna entre los modos visuales claro y oscuro
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  /**
   * Solicita nuevas preguntas al backend e inicializa los valores de la partida.
   * @param {string} playerName Nombre ingresado por el usuario.
   */
  const fetchQuestionsAndPlay = async (playerName) => {
    try {
      const response = await axios.post('http://localhost:3001/api/play', { playerName });
      setPlayer(response.data.playerName);
      setQuestions(response.data.questions);
      setCurrentIndex(0);
      setScore(0);
      setGameState('PLAYING');
    } catch (error) {
      alert("Critical Error: Cannot connect to the server on port 3001.");
    }
  };

  /**
   * Procesa la respuesta del usuario y gestiona el avance de las preguntas.
   * Si es la última pregunta, envía los resultados al servidor para su persistencia.
   * @param {boolean} isCorrect Indica si la respuesta seleccionada fue la acertada.
   */
  const handleAnswer = async (isCorrect) => {
    const newScore = isCorrect ? score + 1 : score;
    if (isCorrect) setScore(newScore);
    // Si quedan preguntas, avanzar al siguiente índice
    if (currentIndex + 1 < 10) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Fin del juego: Persistencia de datos en el backend
      try {
        await axios.post('http://localhost:3001/api/save-result', { 
          name: player, 
          score: newScore 
        });
      } catch (error) {
        console.error("Save failed");
      }
      setGameState('RESULTS');
    }
  };
  return (
    <div className={`App ${theme}`}>
      {/* Renderizado condicional basado en el estado del juego (Máquina de Estados) */}
      
      {/* Pantalla de Inicio */}
      {gameState === 'HOME' && (
        <HomeScreen 
          onStartGame={fetchQuestionsAndPlay} 
          onShowHistory={() => setGameState('HISTORY')} 
          theme={theme}
          toggleTheme={toggleTheme}
        />
      )}
      {/* Pantalla de Juego Activo */}
      {gameState === 'PLAYING' && questions.length > 0 && (
        <TriviaCard 
          data={questions[currentIndex]} 
          onAnswer={handleAnswer} 
          currentNumber={currentIndex + 1} 
        />
      )}
      {/* Pantalla de Resultados Finales */}
      {gameState === 'RESULTS' && (
        <div className="screen-container">
          <p className="subtitle">Reto Completado</p>
          <h1 className="title">{player}</h1>
          <div className="score-circle">
            <span className="score-display">{score}</span>
            <span className="score-max">/ 10</span>
          </div>
          <h2 className={score >= 6 ? 'win-msg' : 'lose-msg'}>
            {score >= 6 ? 'Misión Cumplida' : 'Tienes mucho que aprender'}
          </h2>
          
          <div className="action-buttons">
            <button onClick={() => fetchQuestionsAndPlay(player)} className="primary-button">
              JUGAR DE NUEVO
            </button>
            <button onClick={() => setGameState('HISTORY')} className="secondary-button">
              Tabla de Posiciones
            </button>
            <button onClick={() => setGameState('HOME')} className="home-button">
              Volver
            </button>
          </div>
        </div>
      )}
      {/* Pantalla de Historial/Estadísticas */}
      {gameState === 'HISTORY' && <HistoryScreen onBack={() => setGameState('HOME')} />}
    </div>
  );
}

export default App;