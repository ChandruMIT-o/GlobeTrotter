import { useState } from "react";
import { Link } from "react-router-dom";
import { loginUser } from "../../services/authService";
import InputField from "../../components/InputField/InputField";
import Button from "../../components/Button/Button";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await loginUser(email, password);

      // Save token
      localStorage.setItem("access_token", res.access_token);

      console.log("Login success:", res);
      alert("Login successful!");
    } catch (err) {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <InputField
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <InputField
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <Button text="Login" onClick={handleLogin} />

        <div className="links">
          <Link to="/forgot-password">Forgot Password?</Link>
          <Link to="/register">Create Account</Link>
        </div>
      </div>
    </div>
  );
}
