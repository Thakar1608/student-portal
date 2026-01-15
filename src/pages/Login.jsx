import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/login.css";

export default function Login() {
  const navigate = useNavigate();
  const [exit, setExit] = useState(false);

  const googleLogin = async () => {
    try {
      // start exit animation
      setExit(true);

      // thoda delay so animation dikhe
      setTimeout(async () => {
        await signInWithPopup(auth, googleProvider);
        navigate("/dashboard");
      }, 500);
    } catch {
      alert("Google Login Failed");
      setExit(false);
    }
  };

  return (
    <div className={`login-page ${exit ? "exit" : ""}`}>
      <div className="login-card">
        <h1>Student Portal</h1>
        <p>Login securely using Google</p>

        <button className="google-btn" onClick={googleLogin}>
          Login with Google
        </button>
      </div>
    </div>
  );
}
