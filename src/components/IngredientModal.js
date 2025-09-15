import React from 'react';

// --- ICONS ---
const BackArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    style={{ height: '1.5rem', width: '1.5rem' }}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 19l-7-7 7-7"
    />
  </svg>
);

// --- BASE MODAL ---
const Modal = ({ children, onClose, isFullScreen }) => {
  if (isFullScreen) {
    return <div className="modal-fullscreen">{children}</div>;
  }
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

// --- INGREDIENT MODAL ---
const IngredientModal = ({ dish, onClose }) => {
  if (!dish) return null;
  return (
    <Modal onClose={onClose} isFullScreen={true}>
      <div className="ingredient-modal-container">
        {/* HEADER */}
        <div className="ingredient-modal-header">
          <button onClick={onClose} className="back-button">
            <BackArrowIcon />
          </button>
          <h2 className="ingredient-modal-title">Ingredient list</h2>
        </div>

        {/* DISH INFO WITH IMAGE */}
        <div
          className="ingredient-modal-dish-info"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '1rem',
          }}
        >
          <div className="ingredient-modal-dish-text" style={{ flex: 1 }}>
            <h3 className="ingredient-modal-dish-name">{dish.name}</h3>
            <p className="ingredient-modal-dish-desc">{dish.description}</p>
          </div>

          {/* IMAGE */}
          <img
            src={
              dish.imageUrl ||
              'https://placehold.co/128x128/f97316/white?text=No+Image'
            }
            alt={dish.name}
            style={{
              width: '6rem',
              height: '6rem',
              objectFit: 'cover',
              borderRadius: '0.5rem',
              flexShrink: 0,
            }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                'https://placehold.co/128x128/f97316/white?text=No+Image';
            }}
          />
        </div>

        {/* INGREDIENTS LIST */}
        <div className="ingredient-modal-list-header">
          <h4 className="ingredient-modal-list-title">Ingredients</h4>
          <p className="ingredient-modal-list-serving">
            For {dish.ingredients.length} items
          </p>
        </div>

        <div className="ingredient-list">
          {dish.ingredients.map((ingredient, index) => (
            <div key={index} className="ingredient-item">
              <span className="ingredient-item-name">{ingredient.name}</span>
              <span className="ingredient-item-quantity">
                {ingredient.quantity}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

export default IngredientModal;
