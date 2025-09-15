import React from 'react';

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

export default Filters;
