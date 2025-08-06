import React from "react";

function IngredientControl({ label, quantity, onAdd, onRemove }) {
  const getImageSrc = (ingredientType) => {
    const imageMap = {
      tomato: 'images/tomatoo.png',
      cheese: 'images/cheese.webp',
      meat: 'images/meat.png'
    };
    return imageMap[ingredientType] || '';
  };

  return (
    <div className="ingredient-control">
      <div className="ingredient-info">
        <img 
          src={getImageSrc(label)} 
          alt={label} 
          className="ingredient-image"
        />
        <span className="ingredient-label">{label}</span>
      </div>
      <div className="ingredient-buttons">
        <button
          className="btn btn-remove"
          onClick={onRemove}
          disabled={quantity === 0}
        >
          Remove
        </button>
        <div className="ingredient-count-container">
          <img 
            src={getImageSrc(label)} 
            alt={label} 
            className="ingredient-count-image"
          />
          <span className="ingredient-count">{quantity}</span>
        </div>
        <button className="btn btn-add" onClick={onAdd}>
          Add
        </button>          
      </div>
    </div>
  );
}

export default IngredientControl;
