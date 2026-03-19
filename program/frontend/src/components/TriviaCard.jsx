/**
 * @file TriviaCard.jsx
 * @description Componente encargado de renderizar las preguntas y sus opciones.
 * Incluye un indicador visual de progreso basado en el número de pregunta actual.
 * @author [Hernán Funes R.]
 * @date 8 de marzo, 2026
 */

import React from 'react';

const TriviaCard = ({ data, onAnswer, currentNumber }) => {
  return (
    <div className="screen-container">
      <div className="progress-header">
        <span className="question-counter">Pregunta {currentNumber} of 10</span>
        <div 
            className="progress-fill" 
            style={{ width: `${currentNumber * 10}%` }} // 10% de avance por pregunta
          ></div>
      </div>

      <div className="question-box">
        <h2 className="question-text">{data.pregunta}</h2>
      </div>

      <div className="options-grid">
        {data.opciones.map((opt, i) => (
          <button 
            key={i} 
            className="option-button" 
            onClick={() => onAnswer(i === data.correcta)} // Evalúa si el índice coincide con la respuesta correcta
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TriviaCard;