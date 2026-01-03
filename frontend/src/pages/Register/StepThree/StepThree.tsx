import { useState } from "react";
import InputField from "../../../components/InputField/InputField";
import Button from "../../../components/Button/Button";
import { isStrongPassword } from "../../../utils/validators";
import "./StepThree.css";

interface Props {
  next: () => void;
  back: () => void;
  update: (data: any) => void;
}

export default function StepThree({ next, back, update }: Props) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const valid = password === confirm && isStrongPassword(password);

  return (
    <div className="step">
      <h3>Create Password</h3>

      <InputField
        type="password"
        label="Password"
        placeholder="Create a secure password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <InputField
        type="password"
        label="Re-enter Password"
        placeholder="Repeat your password"
        value={confirm}
        onChange={e => setConfirm(e.target.value)}
      />

      {!valid && password && (
        <p className="error">
          Password must be 8+ chars, include uppercase, number & symbol
        </p>
      )}

      <div className="step-buttons">
        <Button text="Back" onClick={back} />
        <Button
          text="Next"
          disabled={!valid}
          onClick={() => {
            update({ password });
            next();
          }}
        />
      </div>
    </div>
  );
} 
