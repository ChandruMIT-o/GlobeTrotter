import { useState } from "react";
import Button from "../../components/Button/Button";
import InputField from "../../components/InputField/InputField";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordsMatch =
    password.length > 0 && password === confirmPassword;

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Forgot Password</h2>

        {/* STEP 1 – EMAIL */}
        {step === 1 && (
          <>
            <p className="info-text">
              Enter your registered email to receive an OTP.
            </p>

            <InputField
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Button
              text="Send OTP"
              onClick={() => setStep(2)}
            />
          </>
        )}

        {/* STEP 2 – OTP */}
        {step === 2 && (
          <>
            <p className="info-text">
              Enter the OTP sent to your email.
            </p>

            <InputField
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <div className="step-buttons">
              <Button text="Back" onClick={() => setStep(1)} />
              <Button text="Verify OTP" onClick={() => setStep(3)} />
            </div>
          </>
        )}

        {/* STEP 3 – RESET PASSWORD */}
        {step === 3 && (
          <>
            <p className="info-text">
              Create a new password.
            </p>

            <InputField
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <InputField
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {!passwordsMatch && (
              <p className="error-text">Passwords do not match</p>
            )}

            <div className="step-buttons">
              <Button text="Back" onClick={() => setStep(2)} />
              <Button
                text="Reset Password"
                disabled={!passwordsMatch}
                onClick={() => {
                  console.log({ email, otp, password });
                }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
