import { useState } from "react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase/firebaseConfig";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ Step 3.3
  const navigate = useNavigate();

  // ✅ Step 3.4
  const provider = new GoogleAuthProvider();

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      alert(`Welcome ${user.displayName}`);

      // ✅ Redirect after successful login
      navigate("/dashboard");
    } catch (error) {
      alert(error.code);
    }
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    alert("Email/Password login (to be added later)");
  };

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "400px",
        margin: "auto",
        textAlign: "center",
      }}
    >
      <h2>Login</h2>

      {/* Google Login */}
      <button
        onClick={handleGoogleLogin}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px",
          backgroundColor: "#ffffff",
          color: "#000",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Continue with Google
      </button>

      <p>OR</p>

      {/* Email Login (UI only for now) */}
      <form onSubmit={handleEmailLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#1e3a8a",
            color: "#fff",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
