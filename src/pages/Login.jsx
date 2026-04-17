import { useState } from "react";
import { loginWithEmail, loginWithGoogle } from "../auth";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaApple } from "react-icons/fa";

function Login({ onLogin, goToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email || !password) {
      alert("Please fill in email and password");
      return;
    }

    try {
      const user = await loginWithEmail(email, password);

     onLogin({
  uid: user.uid,
  name: user.displayName || "User",
  email: user.email,
  avatar: user.photoURL || null,
});

    } catch (error) {
      alert(error.message);
    }
  };

  const handleGoogle = async () => {
    try {
      const user = await loginWithGoogle();

     onLogin({
  uid: user.uid,
  name: user.displayName || "Google User",
  email: user.email,
  avatar: user.photoURL || null,
});
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-phone">
        <div className="auth-top">
          <button
            type="button"
            className="auth-back"
            onClick={goToRegister}
          >
            ← Back
          </button>
        </div>

        <div className="auth-card">
          <h1>Welcome back</h1>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <button type="submit" className="primary-auth-button">
              Sign in
            </button>
          </form>

          <div className="auth-divider">
            <span>Sign in with</span>
          </div>

          <div className="social-row">
  <button type="button" className="social-btn" onClick={handleGoogle}>
    <FcGoogle size={24} />
  </button>

  <button type="button" className="social-btn disabled-btn" disabled>
    <FaFacebookF size={20} />
  </button>

  <button type="button" className="social-btn disabled-btn" disabled>
    <FaApple size={22} />
  </button>
</div>

          <p className="auth-switch-text">
            Don’t have an account?{" "}
            <button
              type="button"
              className="auth-link-btn"
              onClick={goToRegister}
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;