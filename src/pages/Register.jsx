import { useState } from "react";
import { registerWithEmail, loginWithGoogle } from "../auth";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaApple } from "react-icons/fa";

function Register({ onRegister, goToLogin }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(true);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!fullName || !email || !password) {
      alert("Please fill in all fields");
      return;
    }

    if (!agree) {
      alert("You must agree to the processing of personal data");
      return;
    }

    try {
      const user = await registerWithEmail(fullName, email, password);

      onRegister({
  uid: user.uid,
  name: user.displayName || fullName,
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

     onRegister({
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
          <button type="button" className="auth-back" onClick={goToLogin}>
            ← Back
          </button>
        </div>

        <div className="auth-card">
          <h1>Get Started</h1>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter Full Name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
              />
            </div>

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

            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={agree}
                onChange={() => setAgree(!agree)}
              />
              <span>
                I agree to the processing of <a href="#">Personal Data</a>
              </span>
            </label>

            <button type="submit" className="primary-auth-button">
              Sign up
            </button>
          </form>

          <div className="auth-divider">
            <span>Sign up with</span>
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
            Already have an account?{" "}
            <button type="button" className="auth-link-btn" onClick={goToLogin}>
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;