import React from 'react';

export function PartSuggestionCard({ part, onViewDetail }) {
  return (
    <article>
      <h3>{part.name}</h3>
      <p>{part.description}</p>
      <p>Difficulty: {part.difficulty}</p>
      <button type="button" onClick={() => onViewDetail(part.id)}>
        View details
      </button>
    </article>
  );
}
