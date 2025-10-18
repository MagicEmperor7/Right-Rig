import React from 'react'

const PCCompatibilityChecker = ({ selectedParts }) => {
  const checkCompatibility = () => {
    const issues = []
    const warnings = []

    // CPU and Motherboard socket compatibility
    if (selectedParts.cpu && selectedParts.motherboard) {
      if (selectedParts.cpu.socket !== selectedParts.motherboard.socket) {
        issues.push({
          type: 'error',
          message: 'CPU socket does not match motherboard socket',
          parts: ['cpu', 'motherboard']
        })
      }
    }

    // RAM and Motherboard compatibility
    if (selectedParts.memory && selectedParts.motherboard) {
      if (!selectedParts.motherboard.memoryType.includes(selectedParts.memory.type)) {
        issues.push({
          type: 'error',
          message: 'RAM type not supported by motherboard',
          parts: ['memory', 'motherboard']
        })
      }
    }

    // GPU and PSU power compatibility
    if (selectedParts.gpu && selectedParts.psu) {
      const gpuPower = selectedParts.gpu.powerRequirement || 0
      const psuPower = selectedParts.psu.wattage || 0
      
      if (gpuPower > psuPower * 0.8) {
        issues.push({
          type: 'error',
          message: 'PSU may not provide enough power for GPU',
          parts: ['gpu', 'psu']
        })
      } else if (gpuPower > psuPower * 0.6) {
        warnings.push({
          type: 'warning',
          message: 'PSU is close to power limit - consider higher wattage',
          parts: ['gpu', 'psu']
        })
      }
    }

    // Case and GPU size compatibility
    if (selectedParts.gpu && selectedParts.case) {
      const gpuLength = selectedParts.gpu.length || 0
      const caseGpuClearance = selectedParts.case.gpuClearance || 0
      
      if (gpuLength > caseGpuClearance) {
        issues.push({
          type: 'error',
          message: 'GPU may not fit in selected case',
          parts: ['gpu', 'case']
        })
      }
    }

    // CPU Cooler and Case compatibility
    if (selectedParts.cooling && selectedParts.case) {
      const coolerHeight = selectedParts.cooling.height || 0
      const caseCpuClearance = selectedParts.case.cpuCoolerClearance || 0
      
      if (coolerHeight > caseCpuClearance) {
        issues.push({
          type: 'error',
          message: 'CPU cooler may not fit in selected case',
          parts: ['cooling', 'case']
        })
      }
    }

    // Overall power consumption check
    const totalPowerDraw = calculateTotalPower()
    if (selectedParts.psu && totalPowerDraw > selectedParts.psu.wattage * 0.9) {
      issues.push({
        type: 'error',
        message: 'Total system power draw exceeds PSU capacity',
        parts: ['psu']
      })
    } else if (selectedParts.psu && totalPowerDraw > selectedParts.psu.wattage * 0.8) {
      warnings.push({
        type: 'warning',
        message: 'System will use most of PSU capacity - consider higher wattage',
        parts: ['psu']
      })
    }

    return { issues, warnings }
  }

  const calculateTotalPower = () => {
    let total = 0
    if (selectedParts.cpu) total += selectedParts.cpu.tdp || 65
    if (selectedParts.gpu) total += selectedParts.gpu.powerConsumption || 150
    if (selectedParts.motherboard) total += 50 // Estimated
    if (selectedParts.memory) total += 10 // Estimated
    if (selectedParts.storage) total += 15 // Estimated
    total += 50 // Fans, misc
    return total
  }

  const { issues, warnings } = checkCompatibility()
  const selectedCount = Object.values(selectedParts).filter(part => part).length

  if (selectedCount < 2) {
    return (
      <div className="compatibility-checker">
        <h3>Compatibility Check</h3>
        <p className="compatibility-message">
          Select more components to check compatibility
        </p>
      </div>
    )
  }

  return (
    <div className="compatibility-checker">
      <h3>Compatibility Check</h3>
      
      <div className="compatibility-status">
        {issues.length === 0 && warnings.length === 0 && (
          <div className="status-item success">
            <span className="status-icon">✅</span>
            <span>All components are compatible</span>
          </div>
        )}
        
        {issues.length === 0 && warnings.length > 0 && (
          <div className="status-item warning">
            <span className="status-icon">⚠️</span>
            <span>Compatible with warnings</span>
          </div>
        )}
        
        {issues.length > 0 && (
          <div className="status-item error">
            <span className="status-icon">❌</span>
            <span>Compatibility issues found</span>
          </div>
        )}
      </div>

      {issues.length > 0 && (
        <div className="compatibility-issues">
          <h4>Issues</h4>
          {issues.map((issue, index) => (
            <div key={index} className="issue error">
              <span className="issue-icon">❌</span>
              <span className="issue-message">{issue.message}</span>
            </div>
          ))}
        </div>
      )}

      {warnings.length > 0 && (
        <div className="compatibility-warnings">
          <h4>Warnings</h4>
          {warnings.map((warning, index) => (
            <div key={index} className="issue warning">
              <span className="issue-icon">⚠️</span>
              <span className="issue-message">{warning.message}</span>
            </div>
          ))}
        </div>
      )}

      <div className="power-estimate">
        <h4>Power Consumption</h4>
        <div className="power-info">
          <span>Estimated: {calculateTotalPower()}W</span>
          {selectedParts.psu && (
            <span>PSU: {selectedParts.psu.wattage}W</span>
          )}
        </div>
        {selectedParts.psu && (
          <div className="power-bar">
            <div 
              className="power-usage"
              style={{ 
                width: `${Math.min(100, (calculateTotalPower() / selectedParts.psu.wattage) * 100)}%`,
                backgroundColor: calculateTotalPower() > selectedParts.psu.wattage * 0.8 ? '#f44336' : '#4caf50'
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default PCCompatibilityChecker