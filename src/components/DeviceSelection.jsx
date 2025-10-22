import React from 'react'

function DeviceSelection({ onSelect }) {
  return (
    <>
      <h2>What are you looking for?</h2>
      <div className="choice-section">
        <div className="choice-card" onClick={() => onSelect('Laptop')}>
          <h2>Laptop</h2>
          <p>Portable, lightweight, and perfect for on-the-go use.</p>
        </div>
        <div className="choice-card" onClick={() => onSelect('Desktop')}>
          <h2>Desktop</h2>
          <p>Powerful, upgradable, and ideal for home or office setups.</p>
        </div>
        <div className="choice-card optimize-card" onClick={() => onSelect('Optimize')}>
          <h2>Optimize Your Machine</h2>
          <p>Enhance your existing computer's performance and efficiency.</p>
        </div>
      </div>
    </>
  )
}

export default DeviceSelection
