
import React, { useState } from 'react';
import Burger from './burguer';
import IngredientList from './list';
import { useNavigate } from 'react-router-dom';

const INGREDIENT_PRICES = { 
  tomato: 100,
  cheese: 80,
  meat: 130,
};

function BuilderPage() {
  const [ingredients, setIngredients] = useState({ tomato: 0, cheese: 0, meat: 0 });
  const navigate = useNavigate();

  const addIngredient = (type) => {
    setIngredients((prev) => ({
      ...prev,
      [type]: prev[type] + 1
    }));
  };

  const removeIngredient = (type) => {
    setIngredients((prev) => ({
      ...prev,
      [type]: prev[type] > 0 ? prev[type] - 1 : 0
    }));
  };

  const totalPrice = Object.keys(ingredients)
    .reduce((sum, key) => sum + INGREDIENT_PRICES[key] * ingredients[key], 0);

  return (
    <div className="builder-container">
      <div className="builder-header">
        <h1>Build Your Burger</h1>
        
      </div>
      
      <div className="builder-content">
        <div className="burger-container">
          <Burger ingredients={ingredients} />
        </div>
        
        <div className="controls-container">
          <h2 className="controls-title">Customize Your Burger</h2>
          <IngredientList 
            ingredients={ingredients} 
            onAdd={addIngredient} 
            onRemove={removeIngredient} 
          />
          
          <div className="price-summary">
            <p className="total-price">Total: Rs{totalPrice.toFixed(2)}</p>
            <button 
              className="btn-primary" 
              onClick={() => navigate('/summary', { state: { ingredients, totalPrice } })}
            >
              View Order Summary
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuilderPage;
