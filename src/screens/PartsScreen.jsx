import React from 'react';
import { canAccessPartsSuggestions } from '../lib/orderRules.js';
import { PartSuggestionCard } from '../components/PartSuggestionCard.jsx';

export function PartsScreen({ planCode, parts, onOpenPart }) {
  if (!canAccessPartsSuggestions(planCode)) {
    return (
      <main>
        <h1>Parts Suggestions</h1>
        <p>Upgrade to Regular or Pro to access robot vacuum parts suggestions and ordering.</p>
      </main>
    );
  }

  return (
    <main>
      <h1>Parts Suggestions</h1>
      {parts.map((part) => (
        <PartSuggestionCard key={part.id} part={part} onViewDetail={onOpenPart} />
      ))}
    </main>
  );
}
