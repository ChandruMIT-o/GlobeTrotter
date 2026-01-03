import "./StepIndicator.css";

interface Props {
  currentStep: number;
  totalSteps: number;
}

export default function StepIndicator({ currentStep, totalSteps }: Props) {
  return (
    <div className="step-indicator">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={`step-dot ${index + 1 <= currentStep ? "active" : ""}`}
        />
      ))}
    </div>
  );
}
