import React from 'react'

function BudgetSelection({ useCase, onSelect, onBack }) {
  const budgetRanges = [
    { range: '30k-40k', label: '₹30,000 - ₹40,000', description: `Basic systems suitable for light tasks in ${useCase}.` },
    { range: '40k-50k', label: '₹40,000 - ₹50,000', description: `Entry-level systems with better performance for small projects in ${useCase}.` },
    { range: '50k-60k', label: '₹50,000 - ₹60,000', description: `Mid-range systems capable of handling moderate ${useCase} tasks.` },
    { range: '60k-70k', label: '₹60,000 - ₹70,000', description: `High-performance systems for semi-professional ${useCase} tasks.` },
    { range: '70k-100k', label: '₹70,000 - ₹100,000', description: `Premium systems for professional ${useCase} tasks and rendering.` }
  ]

  return (
    <>
      <div className="choice-section">
        {budgetRanges.map((budget) => (
          <div key={budget.range} className="choice-card" onClick={() => onSelect(budget.range)}>
            <h2>{budget.label}</h2>
            <p>{budget.description}</p>
          </div>
        ))}
      </div>
      <button className="back-button" onClick={onBack}>Back</button>
    </>
  )
}

export default BudgetSelection
