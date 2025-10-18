import React from 'react'
import { productsLaptop, productsDesktop } from '../data/products'

function ProductList({ device, useCase, budget, onBack }) {
  const products = device === 'Desktop' ? productsDesktop : productsLaptop
  const [minBudget, maxBudget] = budget.split('-').map(b => parseInt(b.replace('k', '000')))
  const filteredProducts = products.filter(product => product.price >= minBudget && product.price <= maxBudget)

  return (
    <>
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <div key={index} className="product-card">
              <img src={product.image} alt={product.name} className="product-image" />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <ul className="product-specs">
                {product.specs.map((spec, i) => (
                  <li key={i}>{spec}</li>
                ))}
              </ul>
              <p className="product-price">₹{product.price.toLocaleString()}</p>
            </div>
          ))
        ) : (
          <p>No products available in this budget range.</p>
        )}
      </div>
      <button className="back-button" onClick={onBack}>Back</button>
    </>
  )
}

export default ProductList
