import { registerUser } from "../../../services/authService";
import Button from "../../../components/Button/Button";
import "./StepFour.css";

export default function StepFour({ back, data }: any) {
  const handleSubmit = async () => {
    try {
      const payload = {
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone,
        country: data.country,
        state: data.state,
        city: data.city,
        password: data.password,
      };

      const res = await registerUser(payload);
      console.log("Registered:", res);
      alert("Registration successful!");
    } catch (err: any) {
      alert("Registration failed");
      console.error(err);
    }
  };

  return (
    <div className="step">
      <h3>Profile Details</h3>

      <input type="file" />
      <textarea placeholder="Short Description" />

      <div className="step-buttons">
        <Button text="Back" onClick={back} />
        <Button text="Register" onClick={handleSubmit} />
      </div>
    </div>
  );
}
