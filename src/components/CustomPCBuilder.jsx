import React, { useState } from 'react'
import PCPartSelector from './PCPartSelector'
import PCBuildSummary from './PCBuildSummary'
import PCCompatibilityChecker from './PCCompatibilityChecker'

const CustomPCBuilder = ({ onBack, onNavigateHome }) => {
  const [selectedParts, setSelectedParts] = useState({
    cpu: null,
    motherboard: null,
    memory: null,
    storage: null,
    gpu: null,
    psu: null,
    case: null,
    cooling: null
  })

  const [currentStep, setCurrentStep] = useState('cpu')
  const [showSummary, setShowSummary] = useState(false)

  const partOrder = ['cpu', 'motherboard', 'memory', 'storage', 'gpu', 'psu', 'case', 'cooling']
  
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

  const partIcons = {
    cpu: '🖥️',
    motherboard: '🔌',
    memory: '💾',
    storage: '💿',
    gpu: '🎮',
    psu: '⚡',
    case: '📦',
    cooling: '❄️'
  }

  const handlePartSelect = (partType, part) => {
    setSelectedParts(prev => ({
      ...prev,
      [partType]: part
    }))

    // Auto-advance to next step
    const currentIndex = partOrder.indexOf(partType)
    if (currentIndex < partOrder.length - 1) {
      setCurrentStep(partOrder[currentIndex + 1])
    } else {
      setShowSummary(true)
    }
  }

  const handleStepClick = (step) => {
    setCurrentStep(step)
    setShowSummary(false)
  }

  const getTotalPrice = () => {
    return Object.values(selectedParts)
      .filter(part => part)
      .reduce((total, part) => total + part.price, 0)
  }

  const getCompletedSteps = () => {
    return Object.keys(selectedParts).filter(key => selectedParts[key])
  }

  return (
    <div className="custom-pc-builder">
      <div className="builder-header">
        <h2>Custom PC Builder</h2>
        <p>Build your perfect PC step by step</p>
      </div>

      <div className="builder-content">
        {/* Progress Steps */}
        <div className="build-steps">
          {partOrder.map((part, index) => (
            <div 
              key={part}
              className={`step ${currentStep === part ? 'active' : ''} ${selectedParts[part] ? 'completed' : ''}`}
              onClick={() => handleStepClick(part)}
            >
              <div className="step-icon">{partIcons[part]}</div>
              <div className="step-number">{index + 1}</div>
              <div className="step-label">{partLabels[part]}</div>
              {selectedParts[part] && (
                <div className="step-selected">{selectedParts[part].name}</div>
              )}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="builder-main">
          {!showSummary ? (
            <PCPartSelector
              partType={currentStep}
              partLabel={partLabels[currentStep]}
              selectedParts={selectedParts}
              onPartSelect={handlePartSelect}
            />
          ) : (
            <PCBuildSummary
              selectedParts={selectedParts}
              totalPrice={getTotalPrice()}
              onEditPart={handleStepClick}
            />
          )}
        </div>

        {/* Sidebar */}
        <div className="builder-sidebar">
          <PCCompatibilityChecker selectedParts={selectedParts} />
          
          <div className="build-summary-card">
            <h3>Build Summary</h3>
            <div className="summary-stats">
              <div className="stat">
                <span className="stat-label">Parts Selected:</span>
                <span className="stat-value">{getCompletedSteps().length}/8</span>
              </div>
              <div className="stat">
                <span className="stat-label">Total Price:</span>
                <span className="stat-value">${getTotalPrice().toLocaleString()}</span>
              </div>
            </div>
            
            {getCompletedSteps().length === 8 && (
              <button 
                className="view-summary-btn"
                onClick={() => setShowSummary(true)}
              >
                View Complete Build
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="builder-actions">
        <div className="navigation-buttons">
          <button className="back-button" onClick={onBack}>
            Back to Use Cases
          </button>
          <button className="home-button" onClick={onNavigateHome} title="Go to Home">
            🏠 Home
          </button>
        </div>
        {showSummary && (
          <button className="save-build-btn">
            Save Build
          </button>
        )}
      </div>
    </div>
  )
}

export default CustomPCBuilder