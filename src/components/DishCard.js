import React from 'react';

// --- ICONS ---
const VegIcon = () => (
    <svg style={{ width: '1rem', height: '1rem', border: '1px solid var(--green-500)', padding: '2px', marginLeft: '0.5rem' }} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8" fill="var(--green-500)"></circle>
    </svg>
);
const NonVegIcon = () => (
    <svg style={{ width: '1rem', height: '1rem', border: '1px solid var(--red-500)', padding: '2px', marginLeft: '0.5rem' }} viewBox="0 0 24 24">
        <polygon points="12 2 22 22 2 22" fill="var(--red-500)"></polygon>
    </svg>
);
const IngredientIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ height: '1.25rem', width: '1.25rem', marginRight: '0.25rem', color: 'var(--orange-500)' }} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.333a3.32 3.32 0 012.52 3.249V13.5a1.5 1.5 0 01-1.5 1.5h-8a1.5 1.5 0 01-1.5-1.5V7.582A3.32 3.32 0 014.02 4.333V3a1 1 0 011-1h4zm-1 3.5a1.5 1.5 0 00-3 0V13h6V5.5a1.5 1.5 0 00-3 0z" clipRule="evenodd" />
        <path d="M5.5 16h9a.5.5 0 010 1h-9a.5.5 0 010-1z" />
    </svg>
);

const DishCard = ({ dish, onAdd, onRemove, onViewMore, onViewIngredients, cartItem }) => {
    return (
        <div className="dish-card">
            <div className="dish-info">
                <div className="dish-name-container">
                    <h3 className="dish-name">{dish.name}</h3>
                    {dish.isVeg ? <VegIcon /> : <NonVegIcon />}
                </div>
                <p className="dish-description">
                    {dish.description.substring(0, 50)}...
                    <button onClick={() => onViewMore(dish)} className="read-more-btn">Read more</button>
                </p>
                <button onClick={() => onViewIngredients(dish)} className="ingredient-btn">
                    <IngredientIcon /><span>Ingredient</span>
                </button>
            </div>
            <div className="dish-image-container">
                <img src={dish.imageUrl} alt={dish.name} className="dish-image" />
                 {cartItem ? (
                    <button onClick={() => onRemove(dish)} className="card-action-btn remove-btn">Remove</button>
                ) : (
                    <button onClick={() => onAdd(dish)} className="card-action-btn add-btn">Add</button>
                )}
            </div>
        </div>
    );
};

export default DishCard;
