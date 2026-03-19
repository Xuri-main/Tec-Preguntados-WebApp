/**
 * @file HomeScreen.jsx
 * @description Pantalla de bienvenida y punto de entrada de la aplicación.
 * Maneja el registro del nombre del jugador y la configuración del tema visual.
 * @author [Hernán Funes R.]
 * @date 8 de marzo, 2026
 */

import React, { useState } from 'react';

const HomeScreen = ({ onStartGame, onShowHistory, theme, toggleTheme }) => {
const [name, setName] = useState('');     // Estado local para el input de texto
  const [error, setError] = useState('');   // Estado para validación de entrada vacía

  /**
   * Valida que el nombre no contenga solo espacios antes de iniciar el juego.
   */
  const handlePlay = () => {
    if (!name.trim()) {
      setError("Oops! Por favor ingresa un nombre válido para jugar.");
      return;
    }
    setError('');
    onStartGame(name);
  };

  return (
    <div className="screen-container">
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      <div className="hero-section">
        <h1 className="title">PREGUNTADOS</h1>
        <p className="subtitle">Responde bien 6 para ganar</p>
      </div>

      <div className="input-group">
        <input 
          type="text" 
          className={`player-input ${error ? 'input-error' : ''}`} 
          placeholder="Ingrese su nombre para jugar" 
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(''); // Limpia el error al escribir
          }}
          onKeyDown={(e) => e.key === 'Enter' && handlePlay()} // Soporte para la tecla Enter
        />
        {error && <p className="error-message">{error}</p>}
      </div>

      <div className="action-buttons">
        <button className="primary-button" onClick={handlePlay}>
          INICIAR PARTIDA
        </button>
        <button className="secondary-button" onClick={onShowHistory}>
          TABLA DE POSICIONES
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;