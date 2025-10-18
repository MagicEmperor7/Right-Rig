import React, { useState } from 'react'
import DeviceSelection from './components/DeviceSelection'
import UseCaseSelection from './components/UseCaseSelection'
import BudgetSelection from './components/BudgetSelection'
import ProductList from './components/ProductList'
import CustomPCBuilder from './components/CustomPCBuilder'
import './App.css'

function App() {
  const [step, setStep] = useState('device')
  const [device, setDevice] = useState(null)
  const [useCase, setUseCase] = useState(null)
  const [budget, setBudget] = useState(null)

  const handleDeviceSelect = (selectedDevice) => {
    setDevice(selectedDevice)
    setStep('useCase')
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
    } else if (step === 'useCase') {
      setStep('device')
      setDevice(null)
    }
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
        </h1>
        <p id="main-subtitle">
          {step === 'device' && 'Find the perfect device for your needs'}
          {step === 'useCase' && `Select the primary purpose for your ${device.toLowerCase()}`}
          {step === 'budget' && 'Select your budget range to see what you can get'}
          {step === 'products' && 'Here are some products that match your criteria'}
          {step === 'custom' && 'We will add build options soon.'}
        </p>
      </header>

      <main id="main-content">
        {step === 'device' && <DeviceSelection onSelect={handleDeviceSelect} />}
        {step === 'useCase' && <UseCaseSelection device={device} onSelect={handleUseCaseSelect} onBack={handleBack} />}
        {step === 'budget' && <BudgetSelection useCase={useCase} onSelect={handleBudgetSelect} onBack={handleBack} />}
        {step === 'products' && <ProductList device={device} useCase={useCase} budget={budget} onBack={handleBack} />}
        {step === 'custom' && <CustomPCBuilder onBack={handleBack} />}
      </main>

      <footer>
        <p>&copy; 2025 Laptop and Desktop Guide. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
