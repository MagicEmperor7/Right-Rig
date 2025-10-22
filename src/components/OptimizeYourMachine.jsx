import React from 'react'

const OptimizeYourMachine = ({ onBack, onNavigateHome }) => {
  return (
    <div className="optimize-machine">
      <div className="optimize-header">
        <h2>Machine Optimization Tools</h2>
        <p>Enhance your computer's performance with our optimization suite</p>
      </div>

      <div className="optimization-options">
        <div className="optimization-card">
          <h3>🚀 Performance Boost</h3>
          <p>Optimize system settings and clean up unnecessary files to improve speed</p>
          <button className="optimize-btn">Start Performance Scan</button>
        </div>

        <div className="optimization-card">
          <h3>🧹 System Cleanup</h3>
          <p>Remove junk files, clear cache, and free up valuable disk space</p>
          <button className="optimize-btn">Clean System</button>
        </div>

        <div className="optimization-card">
          <h3>🔧 Hardware Check</h3>
          <p>Analyze your hardware components and get upgrade recommendations</p>
          <button className="optimize-btn">Check Hardware</button>
        </div>

        <div className="optimization-card">
          <h3>🛡️ Security Scan</h3>
          <p>Scan for malware, update security settings, and protect your system</p>
          <button className="optimize-btn">Security Scan</button>
        </div>

        <div className="optimization-card">
          <h3>⚡ Startup Optimization</h3>
          <p>Manage startup programs to reduce boot time and improve performance</p>
          <button className="optimize-btn">Optimize Startup</button>
        </div>

        <div className="optimization-card">
          <h3>📊 System Monitor</h3>
          <p>Monitor CPU, RAM, and disk usage in real-time</p>
          <button className="optimize-btn">Open Monitor</button>
        </div>
      </div>

      <div className="optimize-actions">
        <div className="navigation-buttons">
          <button className="back-button" onClick={onBack}>
            Back to Device Selection
          </button>
          <button className="home-button" onClick={onNavigateHome} title="Go to Home">
            🏠 Home
          </button>
        </div>
        <button className="run-all-btn">
          🚀 Run Complete Optimization
        </button>
      </div>
    </div>
  )
}

export default OptimizeYourMachine