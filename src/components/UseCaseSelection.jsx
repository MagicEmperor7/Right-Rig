import React from 'react'

function UseCaseSelection({ device, onSelect, onBack }) {
  const useCases = [
    { name: 'Video Editing', description: `High-performance ${device.toLowerCase()}s for editing and rendering videos.` },
    { name: 'Gaming', description: `Powerful ${device.toLowerCase()}s designed for gaming enthusiasts.` },
    { name: 'Office Work', description: `Reliable ${device.toLowerCase()}s for productivity and multitasking.` },
    { name: 'Student', description: `Affordable ${device.toLowerCase()}s for studying and everyday tasks.` }
  ]

  return (
    <>
      <div className="choice-section">
        {useCases.map((useCase) => (
          <div key={useCase.name} className="choice-card" onClick={() => onSelect(useCase.name)}>
            <h2>{useCase.name}</h2>
            <p>{useCase.description}</p>
          </div>
        ))}
        {device === 'Desktop' && (
          <div className="custom-card" onClick={() => onSelect('Custom PC')}>
            <h2>Custom PC</h2>
            <p>Build your own PC tailored to your specific needs and preferences.</p>
          </div>
        )}
      </div>
      <button className="back-button" onClick={onBack}>Back</button>
    </>
  )
}

export default UseCaseSelection
