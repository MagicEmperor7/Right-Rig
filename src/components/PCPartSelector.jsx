import React, { useState, useEffect } from 'react'
import { pcPartsData } from '../data/pcPartsData'

const PCPartSelector = ({ partType, partLabel, selectedParts, onPartSelect }) => {
  const [parts, setParts] = useState([])
  const [filteredParts, setFilteredParts] = useState([])
  const [filters, setFilters] = useState({
    priceRange: 'all',
    brand: 'all',
    sortBy: 'price'
  })

  useEffect(() => {
    // Get compatible parts based on already selected components
    const compatibleParts = getCompatibleParts(partType, selectedParts)
    setParts(compatibleParts)
    setFilteredParts(compatibleParts)
  }, [partType, selectedParts])

  useEffect(() => {
    applyFilters()
  }, [filters, parts])

  const getCompatibleParts = (currentPartType, selected) => {
    let availableParts = pcPartsData[currentPartType] || []

    // Apply compatibility filters based on selected parts
    if (currentPartType === 'motherboard' && selected.cpu) {
      availableParts = availableParts.filter(mb => 
        mb.socket === selected.cpu.socket
      )
    }

    if (currentPartType === 'memory' && selected.motherboard) {
      availableParts = availableParts.filter(ram => 
        selected.motherboard.memoryType.includes(ram.type)
      )
    }

    if (currentPartType === 'gpu' && selected.psu) {
      availableParts = availableParts.filter(gpu => 
        gpu.powerRequirement <= selected.psu.wattage
      )
    }

    return availableParts
  }

  const applyFilters = () => {
    let filtered = [...parts]

    // Price filter
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number)
      filtered = filtered.filter(part => 
        part.price >= min && (max ? part.price <= max : true)
      )
    }

    // Brand filter
    if (filters.brand !== 'all') {
      filtered = filtered.filter(part => part.brand === filters.brand)
    }

    // Sort
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        case 'name':
          return a.name.localeCompare(b.name)
        case 'rating':
          return b.rating - a.rating
        default:
          return 0
      }
    })

    setFilteredParts(filtered)
  }

  const getBrands = () => {
    const brands = [...new Set(parts.map(part => part.brand))]
    return brands.sort()
  }

  const getPriceRanges = () => {
    return [
      { value: 'all', label: 'All Prices' },
      { value: '0-100', label: 'Under $100' },
      { value: '100-300', label: '$100 - $300' },
      { value: '300-600', label: '$300 - $600' },
      { value: '600-1000', label: '$600 - $1,000' },
      { value: '1000-', label: 'Over $1,000' }
    ]
  }

  return (
    <div className="part-selector">
      <div className="selector-header">
        <h3>Select {partLabel}</h3>
        <p>Choose from {filteredParts.length} compatible options</p>
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="filter-group">
          <label>Price Range:</label>
          <select 
            value={filters.priceRange}
            onChange={(e) => setFilters(prev => ({ ...prev, priceRange: e.target.value }))}
          >
            {getPriceRanges().map(range => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Brand:</label>
          <select 
            value={filters.brand}
            onChange={(e) => setFilters(prev => ({ ...prev, brand: e.target.value }))}
          >
            <option value="all">All Brands</option>
            {getBrands().map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort by:</label>
          <select 
            value={filters.sortBy}
            onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
          >
            <option value="price">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      {/* Parts Grid */}
      <div className="parts-grid">
        {filteredParts.map(part => (
          <div 
            key={part.id}
            className="part-card"
            onClick={() => onPartSelect(partType, part)}
          >
            <div className="part-image">
              <img src={part.image || '/api/placeholder/200/150'} alt={part.name} />
            </div>
            <div className="part-info">
              <h4 className="part-name">{part.name}</h4>
              <p className="part-brand">{part.brand}</p>
              <div className="part-specs">
                {part.specs && Object.entries(part.specs).slice(0, 2).map(([key, value]) => (
                  <span key={key} className="spec">
                    {key}: {value}
                  </span>
                ))}
              </div>
              <div className="part-rating">
                {'★'.repeat(Math.floor(part.rating))} ({part.rating})
              </div>
              <div className="part-price">${part.price.toLocaleString()}</div>
            </div>
            <div className="part-actions">
              <button className="select-part-btn">
                Select This Part
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredParts.length === 0 && (
        <div className="no-parts">
          <p>No compatible parts found with current filters.</p>
          <button onClick={() => setFilters({ priceRange: 'all', brand: 'all', sortBy: 'price' })}>
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}

export default PCPartSelector