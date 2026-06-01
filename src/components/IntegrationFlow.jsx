import './IntegrationFlow.css'

function IntegrationFlow({ steps }) {
  if (!steps.length) {
    return null
  }

  return (
    <div className="integration-flow">
      {steps.map((step, index) => (
        <div key={step.label} className="integration-flow__block">
          <div className={`integration-flow__step integration-flow__step--${step.status}`}>
            <span className="integration-flow__indicator" aria-hidden="true" />
            <div className="integration-flow__content">
              <p className="integration-flow__label">{step.label}</p>
              {step.detail && (
                <p className="integration-flow__detail">{step.detail}</p>
              )}
            </div>
          </div>
          {index < steps.length - 1 && (
            <div className="integration-flow__arrow" aria-hidden="true">
              ↓
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default IntegrationFlow
