import { useState } from "react";
import StepOne from "./StepOne/StepOne";
import StepTwo from "./StepTwo/StepTwo";
import StepThree from "./StepThree/StepThree";
import StepFour from "./StepFour/StepFour";
import StepIndicator from "../../components/StepIndicator/StepIndicator";
import "./Register.css";

export default function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({});

  const update = (data: any) =>
    setFormData({ ...formData, ...data });

  return (
    <div className="auth-container">
      <div className="auth-box">
        <StepIndicator currentStep={step} totalSteps={4} />

        {step === 1 && <StepOne next={() => setStep(2)} update={update} data={formData} />}
        {step === 2 && <StepTwo next={() => setStep(3)} back={() => setStep(1)} update={update} data={formData} />}
        {step === 3 && <StepThree next={() => setStep(4)} back={() => setStep(2)} update={update} data={formData} />}
        {step === 4 && <StepFour back={() => setStep(3)} data={formData} />}
      </div>
    </div>
  );
}
