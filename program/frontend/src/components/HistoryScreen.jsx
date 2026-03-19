/**
 * @file HistoryScreen.jsx
 * @description Componente de visualización del historial de partidas (Leaderboard).
 * Recupera los datos del servidor y los presenta en un formato de ranking competitivo.
 * @author [Hernán Funes R.]
 * @date 8 de marzo, 2026
 */

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const HistoryScreen = ({ onBack }) => {
  const [history, setHistory] = useState([]);

  /**
   * Efecto de carga inicial: Recupera el historial del backend y lo ordena 
   * por puntaje de forma descendente.
   */
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/history');
        const sorted = response.data.sort((a, b) => b.score - a.score);
        setHistory(sorted);
      } catch (e) { console.error("Error loading history", e); }
    };
    fetchHistory();
  }, []);

  return (
    <div className="screen-container">
      <div className="hero-section">
        <h1 className="title" style={{fontSize: '2.5rem'}}>SALON DE LA FAMA</h1>
        <p className="subtitle">Solo los mejores se mantienen aquí</p>
      </div>

      <div className="leaderboard-wrapper">
        {history.length > 0 ? (
          history.map((player, index) => (
            <div key={index} className={`player-card rank-${index + 1}`}>
              <div className="rank-indicator">#{index + 1}</div>
              <div className="player-details">
                <p className="player-id">{player.name}</p>
                <p className="player-meta">{player.date.split(',')[0]}</p>
              </div>
              <div className="score-tag">
                <span className="current-score">{player.score}</span>
                <span className="max-score">/10</span>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p>The arena is empty. Be the first legend!</p>
          </div>
        )}
      </div>

      <button className="secondary-button" onClick={onBack} style={{marginTop: '2rem'}}>
        BACK TO MENU
      </button>
    </div>
  );
};

export default HistoryScreen;