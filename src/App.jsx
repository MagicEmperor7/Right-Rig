import React, { useState } from 'react'
import DeviceSelection from './components/DeviceSelection'
import UseCaseSelection from './components/UseCaseSelection'
import BudgetSelection from './components/BudgetSelection'
import ProductList from './components/ProductList'
import CustomPCBuilder from './components/CustomPCBuilder'
import OptimizeYourMachine from './components/OptimizeYourMachine'
import './App.css'

function App() {
  const [step, setStep] = useState('device')
  const [device, setDevice] = useState(null)
  const [useCase, setUseCase] = useState(null)
  const [budget, setBudget] = useState(null)

  const handleDeviceSelect = (selectedDevice) => {
    setDevice(selectedDevice)
    if (selectedDevice === 'Optimize') {
      setStep('optimize')
    } else {
      setStep('useCase')
    }
  }

  const handleUseCaseSelect = (selectedUseCase) => {
    setUseCase(selectedUseCase)
    if (selectedUseCase === 'Custom PC') {
      setStep('custom')
    } else {
      setStep('budget')
    }
  }

  const handleBudgetSelect = (selectedBudget) => {
    setBudget(selectedBudget)
    setStep('products')
  }

  const handleBack = () => {
    if (step === 'products') {
      setStep('budget')
      setBudget(null)
    } else if (step === 'budget' || step === 'custom') {
      setStep('useCase')
      setUseCase(null)
    } else if (step === 'useCase' || step === 'optimize') {
      setStep('device')
      setDevice(null)
    }
  }

  const handleNavigateHome = () => {
    setStep('device')
    setDevice(null)
    setUseCase(null)
    setBudget(null)
  }

  return (
    <div className="app">
      <header>
        <h1 id="main-title">
          {step === 'device' && 'Choose Your Device'}
          {step === 'useCase' && `Choose Your ${device} Use Case`}
          {step === 'budget' && `Choose Your Budget for ${useCase}`}
          {step === 'products' && `Products for ${useCase} in Budget: ${budget}`}
          {step === 'custom' && 'Custom PC'}
          {step === 'optimize' && 'Optimize Your Machine'}
        </h1>
        <p id="main-subtitle">
          {step === 'device' && 'Find the perfect device for your needs'}
          {step === 'useCase' && `Select the primary purpose for your ${device.toLowerCase()}`}
          {step === 'budget' && 'Select your budget range to see what you can get'}
          {step === 'products' && 'Here are some products that match your criteria'}
          {step === 'custom' && 'Build your perfect PC step by step with compatibility checking'}
          {step === 'optimize' && 'Enhance your computer\'s performance with our optimization tools'}
        </p>
      </header>

      <main id="main-content">
        {step === 'device' && <DeviceSelection onSelect={handleDeviceSelect} />}
        {step === 'useCase' && <UseCaseSelection device={device} onSelect={handleUseCaseSelect} onBack={handleBack} />}
        {step === 'budget' && <BudgetSelection useCase={useCase} onSelect={handleBudgetSelect} onBack={handleBack} />}
        {step === 'products' && <ProductList device={device} useCase={useCase} budget={budget} onBack={handleBack} />}
        {step === 'custom' && <CustomPCBuilder onBack={handleBack} onNavigateHome={handleNavigateHome} />}
        {step === 'optimize' && <OptimizeYourMachine onBack={handleBack} onNavigateHome={handleNavigateHome} />}
      </main>

      <footer>
        <p>&copy; 2025 Laptop and Desktop Guide. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
