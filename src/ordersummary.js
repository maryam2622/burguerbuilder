import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function OrderSummaryPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { ingredients, totalPrice } = state || { ingredients: {}, totalPrice: 0 };

  const getImageSrc = (ingredientType) => {
    const imageMap = {
      tomato: 'images/tomatoo.png',
      cheese: 'images/cheese.webp',
      meat: 'images/meat.png'
    };
    return imageMap[ingredientType] || '';
  };

  const placeOrder = () => {
    alert('Order Placed Successfully! 🍔');
    navigate('/');
  };

  const goBack = () => {
    navigate('/');
  };

  return (
    <div className="summary-container">
      <div className="summary-header">
        <h1>Order Summary</h1>
      </div>

      
      <div className="summary-content">
        <ul className="order-list">
          {Object.entries(ingredients)
            .filter(([type, qty]) => qty > 0)
            .map(([type, qty]) => (
            <li key={type} className="order-item">
              <div className="order-item-info">
                <img 
                  src={getImageSrc(type)} 
                  alt={type} 
                  className="order-item-image"
                />
                <span className="ingredient-name">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
              </div>
              <div className="order-item-quantity">
                <img 
                  src={getImageSrc(type)} 
                  alt={type} 
                  className="order-quantity-image"
                />
                <span className="ingredient-quantity">{qty}</span>
              </div>
            </li>
          ))}

        </ul>
        
        {Object.values(ingredients).every(qty => qty === 0) && (
          <p className="no-ingredients">No ingredients selected!</p>
        )}
        
        <div className="summary-total">
          <p>Total: Rs{totalPrice.toFixed(2)}</p>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <button className="btn-secondary" onClick={goBack}>
            Back to Builder
          </button>
          <button 
            className="btn-success" 
            onClick={placeOrder}
            disabled={Object.values(ingredients).every(qty => qty === 0)}
          >
            place order
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderSummaryPage;
