
import React from 'react';

function Burger({ ingredients }) {
  const getImageSrc = (ingredientType) => {
    const imageMap = {
      tomato: 'images/tomatoo.png',
      cheese: 'images/cheese.webp',
      meat: 'images/meat.png'
    };
    return imageMap[ingredientType] || '';
  };

  const renderIngredients = () => {
    const allIngredients = [];
    
    Object.entries(ingredients).forEach(([type, amount]) => {
      for (let i = 0; i < amount; i++) {
        allIngredients.push(
          <img 
            key={type + i}
            src={getImageSrc(type)} 
            alt={type} 
            className="ingredient-image-in-bun"
          />
        );
      }
    });
    
    return allIngredients;
  };

  return (
    <div className="burger-display">
      <div className="BreadTop">
        🍞 Top Bun
        <div className="Seeds1"></div>
        <div className="Seeds2"></div>
      </div>
      
      <div className="ingredients-container">
        {Object.values(ingredients).some(qty => qty > 0) ? 
          renderIngredients() : 
          <p className="no-ingredients">Start adding ingredients!</p>
        }
      </div>
      
      <div className="BreadBottom">🍞 Bottom Bun</div>
    </div>
  );
}

export default Burger;
