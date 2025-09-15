import React from 'react';
import DishCard from './DishCard.js';

const ChevronUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ height: '1.5rem', width: '1.5rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
);

const DishList = ({ dishes, cart, onAdd, onRemove, onViewMore, onViewIngredients, category }) => {
    const findCartItem = (dish) => cart.find(item => item.id === dish.id);
    return (
        <div>
            <div className="category-header">
                 <h2 className="category-title">{category}</h2>
                 <ChevronUpIcon />
            </div>
            <div className="category-divider"></div>
            {dishes.map(dish => (
                <DishCard key={dish.id} dish={dish} onAdd={onAdd} onRemove={onRemove} onViewMore={onViewMore} onViewIngredients={onViewIngredients} cartItem={findCartItem(dish)} />
            ))}
        </div>
    );
};

export default DishList;
