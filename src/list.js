
import React from 'react';
import IngredientControl from './ingredient';

function IngredientList({ ingredients, onAdd, onRemove }) {
  return (
    <div className="ingredient-controls">
      {Object.keys(ingredients).map((key) => (
        <IngredientControl 
          key={key} 
          label={key} 
          quantity={ingredients[key]}
          onAdd={() => onAdd(key)} 
          onRemove={() => onRemove(key)} 
        />
      ))}
    </div>
  );
}

export default IngredientList;
