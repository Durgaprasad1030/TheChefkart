import React, { useState, useMemo } from 'react';
import { categories, initialDishes } from './data/mockDishes.js';
import './App.css';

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
const BackArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ height: '1.5rem', width: '1.5rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);
const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ height: '1.25rem', width: '1.25rem', color: '#9ca3af' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);
const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ height: '1.25rem', width: '1.25rem', color: '#6b7281' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);
const ChevronUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ height: '1.5rem', width: '1.5rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
);


// --- MODAL & UI COMPONENTS ---
const Modal = ({ children, onClose, isFullScreen }) => {
    if (isFullScreen) {
        return (
            <div className="modal-fullscreen">
                {children}
            </div>
        );
    }
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content-bottom" onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
};

const IngredientModal = ({ dish, onClose }) => {
    if (!dish) return null;
    return (
        <Modal onClose={onClose} isFullScreen={true}>
            <div className="ingredient-modal-container">
                <div className="ingredient-modal-header">
                    <button onClick={onClose} className="back-button">
                        <BackArrowIcon />
                    </button>
                    <h2 className="ingredient-modal-title">Ingredient list</h2>
                </div>
                <div className="ingredient-modal-dish-info">
                     <div className="ingredient-modal-dish-text">
                         <h3 className="ingredient-modal-dish-name">{dish.name}</h3>
                         <p className="ingredient-modal-dish-desc">{dish.description}</p>
                     </div>
                    
                </div>
                <div className="ingredient-modal-list-header">
                    <h4 className="ingredient-modal-list-title">Ingredients</h4>
                    <p className="ingredient-modal-list-serving">For 2 items</p>
                </div>
                <div className="ingredient-list">
                    {dish.ingredients.map((ingredient, index) => (
                        <div key={index} className="ingredient-item">
                            <span className="ingredient-item-name">{ingredient.name}</span>
                            <span className="ingredient-item-quantity">{ingredient.quantity}</span>
                        </div>
                    ))}
                </div>
            </div>
        </Modal>
    );
};

const DishDetailModal = ({ dish, onClose, onAdd, onRemove, onViewIngredients, cartItem }) => {
    if (!dish) return null;
    return (
        <Modal onClose={onClose}>
            <div className="relative">
                <img src={dish.imageUrl} alt={dish.name} className="dish-detail-modal-image" />
                <div className="dish-detail-modal-body">
                    <div className="dish-detail-modal-header">
                        <div>
                            <h2 className="dish-detail-modal-title">{dish.name} {dish.isVeg ? <VegIcon /> : <NonVegIcon />}</h2>
                            <p className="dish-detail-modal-category">{dish.category}</p>
                        </div>
                        {cartItem ? (
                             <button onClick={() => onRemove(dish)} className="dish-detail-modal-action-btn">Remove</button>
                         ) : (
                             <button onClick={() => onAdd(dish)} className="dish-detail-modal-action-btn">Add</button>
                         )}
                    </div>
                    <p className="dish-detail-modal-desc">{dish.description}</p>
                    <button onClick={() => onViewIngredients(dish)} className="ingredient-btn">
                      <IngredientIcon /><span>Ingredients</span>
                    </button>
                </div>
            </div>
        </Modal>
    );
};

const Header = ({ searchTerm, setSearchTerm }) => (
    <div className="header">
        <div className="header-title-container">
            <BackArrowIcon />
            <h1 className="header-title">Menu</h1>
        </div>
        <div className="search-container">
            <div className="search-icon-container"><SearchIcon /></div>
            <input type="text" placeholder="Search dish for your party......" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="search-input" />
        </div>
    </div>
);

const Footer = ({ totalItems }) => (
    <div className="footer">
        <div className="footer-summary">
            <p className="footer-text">{`Total Dish Selected (${totalItems})`}</p>
            <ChevronRightIcon />
        </div>
        <button className="continue-button">Continue</button>
    </div>
);

const Filters = ({ categories, selectedCategory, setSelectedCategory, cart }) => {
    const getCategoryCount = (category) => cart.reduce((acc, item) => item.category === category ? acc + 1 : acc, 0);
    return (
        <div className="filters-container">
            <div className="filters-list">
                {categories.map(category => {
                    const count = getCategoryCount(category);
                    return (
                        <button key={category} onClick={() => setSelectedCategory(category)} className={`filter-button ${selectedCategory === category ? 'active' : 'inactive'}`}>
                            {category} {count > 0 ? `(${count})` : ''}
                        </button>
                    )
                })}
            </div>
        </div>
    );
};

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

// --- MAIN APP COMPONENT ---
const App = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Main Course');
    const [cart, setCart] = useState([]);
    const [viewingDish, setViewingDish] = useState(null);
    const [viewingIngredients, setViewingIngredients] = useState(null);
    const [showVeg, setShowVeg] = useState(true);
    const [showNonVeg, setShowNonVeg] = useState(true);

    // --- Icons for Toggles (to match image) ---
    const ToggleVegIcon = () => (
        <div className="toggle-icon-container">
            <svg style={{ width: '1rem', height: '1rem', border: '1px solid var(--green-500)', padding: '2px' }} viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8" fill="var(--green-500)"></circle>
            </svg>
        </div>
    );
    const ToggleNonVegIcon = () => (
         <div className="toggle-icon-container">
            <svg style={{ width: '1rem', height: '1rem', border: '1px solid var(--red-500)', padding: '2px' }} viewBox="0 0 24 24">
                <polygon points="12 2 22 22 2 22" fill="var(--red-500)"></polygon>
            </svg>
        </div>
    );

    const handleAddToCart = (dish) => setCart(prev => !prev.find(item => item.id === dish.id) ? [...prev, { ...dish, quantity: 1 }] : prev);
    const handleRemoveFromCart = (dish) => setCart(prev => prev.filter(item => item.id !== dish.id));
    
    const handleViewMore = (dish) => setViewingDish(dish);
    const handleViewIngredients = (dish) => setViewingIngredients(dish);
    
    const totalItems = useMemo(() => cart.length, [cart]);
    
    const filteredDishes = useMemo(() => {
        const byCategory = initialDishes.filter(dish => dish.category === selectedCategory);
        
        const byVeg = byCategory.filter(dish => {
           if (!showVeg && !showNonVeg) {
               return true;
           }
           return (showVeg && dish.isVeg) || (showNonVeg && !dish.isVeg);
        });

        const bySearch = byVeg.filter(dish => dish.name.toLowerCase().includes(searchTerm.toLowerCase()));
        return bySearch;
    }, [searchTerm, selectedCategory, showVeg, showNonVeg]);
    
    const findCartItem = (dish) => dish ? cart.find(item => item.id === dish.id) : null;
    const getCategoryTitle = (category) => category === "Main Course" ? "North Indian" : category;

    return (
        <div className="app-container">
            <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <main className="main-content">
                <Filters categories={categories} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} cart={cart} />
                
                <div className="veg-filter-container">
                    <h2 className="veg-filter-title">{`${selectedCategory}s Selected (${filteredDishes.length})`}</h2>
                    <div className="toggle-switches-container">
                        {/* Veg Toggle */}
                        <div className="toggle-switch-wrapper">
                             <ToggleVegIcon />
                            <label className="toggle-label">
                                <input type="checkbox" checked={showVeg} onChange={() => setShowVeg(!showVeg)} className="toggle-checkbox" />
                                <span className="toggle-slider veg"></span>
                            </label>
                        </div>
                        {/* Non-Veg Toggle */}
                        <div className="toggle-switch-wrapper">
                             <ToggleNonVegIcon />
                            <label className="toggle-label">
                                <input type="checkbox" checked={showNonVeg} onChange={() => setShowNonVeg(!showNonVeg)} className="toggle-checkbox" />
                                <span className="toggle-slider non-veg"></span>
                            </label>
                        </div>
                    </div>
                </div>
                
                <DishList dishes={filteredDishes} cart={cart} onAdd={handleAddToCart} onRemove={handleRemoveFromCart} onViewMore={handleViewMore} onViewIngredients={handleViewIngredients} category={getCategoryTitle(selectedCategory)} />
            </main>
            {totalItems > 0 && <Footer totalItems={totalItems} />}
            {viewingDish && <DishDetailModal dish={viewingDish} onClose={() => setViewingDish(null)} onAdd={handleAddToCart} onRemove={handleRemoveFromCart} cartItem={findCartItem(viewingDish)} onViewIngredients={handleViewIngredients} />}
            {viewingIngredients && <IngredientModal dish={viewingIngredients} onClose={() => setViewingIngredients(null)} />}
        </div>
    );
};

export default App;

