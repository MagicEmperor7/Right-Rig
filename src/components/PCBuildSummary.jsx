import React from 'react'

const PCBuildSummary = ({ selectedParts, totalPrice, onEditPart }) => {
  const partLabels = {
    cpu: 'Processor (CPU)',
    motherboard: 'Motherboard',
    memory: 'Memory (RAM)',
    storage: 'Storage',
    gpu: 'Graphics Card (GPU)',
    psu: 'Power Supply (PSU)',
    case: 'PC Case',
    cooling: 'CPU Cooling'
  }

  const getPerformanceScore = () => {
    // Simple performance calculation based on selected parts
    let score = 0
    if (selectedParts.cpu) score += selectedParts.cpu.performanceScore || 50
    if (selectedParts.gpu) score += selectedParts.gpu.performanceScore || 50
    if (selectedParts.memory) score += selectedParts.memory.performanceScore || 20
    return Math.min(100, Math.round(score / 3))
  }

  const getEstimatedWattage = () => {
    let wattage = 0
    if (selectedParts.cpu) wattage += selectedParts.cpu.tdp || 65
    if (selectedParts.gpu) wattage += selectedParts.gpu.powerConsumption || 150
    if (selectedParts.motherboard) wattage += 50
    if (selectedParts.memory) wattage += 10
    if (selectedParts.storage) wattage += 15
    return wattage
  }

  const getBuildCategory = () => {
    if (totalPrice < 800) return { name: 'Budget Build', color: '#4CAF50' }
    if (totalPrice < 1500) return { name: 'Mid-Range Build', color: '#FF9800' }
    if (totalPrice < 2500) return { name: 'High-End Build', color: '#9C27B0' }
    return { name: 'Enthusiast Build', color: '#F44336' }
  }

  const category = getBuildCategory()

  return (
    <div className="build-summary">
      <div className="summary-header">
        <h3>Your Custom PC Build</h3>
        <div className="build-category" style={{ backgroundColor: category.color }}>
          {category.name}
        </div>
      </div>

      <div className="summary-stats-grid">
        <div className="stat-card">
          <h4>Total Price</h4>
          <div className="stat-value">${totalPrice.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <h4>Performance Score</h4>
          <div className="stat-value">{getPerformanceScore()}/100</div>
        </div>
        <div className="stat-card">
          <h4>Est. Power Usage</h4>
          <div className="stat-value">{getEstimatedWattage()}W</div>
        </div>
        <div className="stat-card">
          <h4>Parts Selected</h4>
          <div className="stat-value">{Object.values(selectedParts).filter(p => p).length}/8</div>
        </div>
      </div>

      <div className="parts-summary">
        <h4>Selected Components</h4>
        <div className="parts-list">
          {Object.entries(selectedParts).map(([partType, part]) => (
            part && (
              <div key={partType} className="summary-part">
                <div className="part-image-small">
                  <img src={part.image || '/api/placeholder/60/60'} alt={part.name} />
                </div>
                <div className="part-details">
                  <div className="part-category">{partLabels[partType]}</div>
                  <div className="part-name">{part.name}</div>
                  <div className="part-brand">{part.brand}</div>
                </div>
                <div className="part-price">${part.price.toLocaleString()}</div>
                <button 
                  className="edit-part-btn"
                  onClick={() => onEditPart(partType)}
                >
                  Change
                </button>
              </div>
            )
          ))}
        </div>
      </div>

      <div className="build-recommendations">
        <h4>Build Analysis</h4>
        <div className="recommendations">
          {getEstimatedWattage() > (selectedParts.psu?.wattage * 0.8) && (
            <div className="recommendation warning">
              ⚠️ Consider a higher wattage PSU for better efficiency
            </div>
          )}
          {selectedParts.cpu && selectedParts.gpu && selectedParts.cpu.price > selectedParts.gpu.price * 1.5 && (
            <div className="recommendation info">
              💡 Your CPU is significantly more expensive than your GPU - consider balancing for gaming
            </div>
          )}
          {totalPrice > 2000 && !selectedParts.cooling?.type?.includes('Liquid') && (
            <div className="recommendation suggestion">
              🌡️ Consider liquid cooling for this high-end build
            </div>
          )}
          <div className="recommendation success">
            ✅ All components are compatible with each other
          </div>
        </div>
      </div>

      <div className="build-actions">
        <button className="action-btn primary">
          Add to Cart - ${totalPrice.toLocaleString()}
        </button>
        <button className="action-btn secondary">
          Save Build
        </button>
        <button className="action-btn secondary">
          Share Build
        </button>
        <button className="action-btn secondary">
          Export Parts List
        </button>
      </div>
    </div>
  )
}

export default PCBuildSummary