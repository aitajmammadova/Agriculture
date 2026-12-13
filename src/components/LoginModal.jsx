import { useState } from "react";
import { CiCircleRemove } from "react-icons/ci";
import { connect } from "react-redux";
import {
  loginUser,
  getCurrentUser,
  clearAuthTokens,
} from "../services/authService";
import toast from "react-hot-toast";


const LoginModal = ({
  handleSignUp,
  handleSignUpExit,
  handleForgotPassword,
  dispatch
}) => {


  const [email, setEmail] = useState(
    () => localStorage.getItem("rememberedEmail") || ""
  );

  const [rememberMe, setRememberMe] = useState(
    () => !!localStorage.getItem("rememberedEmail")
  );
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const data = await loginUser(email, password);

      if (rememberMe) {
        localStorage.setItem("rememberedEmail", email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      localStorage.setItem("accessToken", data.token.access);
      localStorage.setItem("refreshToken", data.token.refresh);

      const currentUser = await getCurrentUser(data.token.access);

      if (!currentUser) {
        throw new Error("Unable to load your profile.");
      }

      dispatch({
        type: "SET_USER",
        payload: currentUser,
      });
      toast.success(`Welcome back, ${currentUser.name || "there"}!`);
      
      handleSignUpExit();

    } catch (err) {
      clearAuthTokens();
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-input">
        <form method="post" onSubmit={handleSubmit}>
          <div className="login-input-head">
            <div className="org">Organick</div>
            <div className="login-input-head-title">
              <p>Welcome Back</p>
              <p className="p login_p">
                Login in with your email address and password
              </p>
            </div>
          </div>

          <div className="login-input-title">
            <div>
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                onChange={(e) => setEmail(e.target.value)}
                name="email"
                value={email}
                type="email"
                required
                placeholder="Enter your email..."
              />
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                onChange={(e) => setPassword(e.target.value)}
                name="password"
                value={password}
                type="password"
                placeholder="Password"
                required
              />
            </div>

            <div className="login-options">
              <div className="login-remember">
                <input
                  type="checkbox"
                  name="remember"
                  id="remember-me"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label htmlFor="remember-me">Remember me</label>
              </div>

              <button
                type="button"
                className="forgot-password-link"
                onClick={handleForgotPassword}
              >
                Forgot password?
              </button>
            </div>
            {error && <p className="login-error">{error}</p>}
            <div className="login-button">

              <button type="submit" disabled={loading}>
                {loading ? "Signing in..." : "Sign In"}
              </button>


            </div>
          </div>
        </form>
        <div className="sign-up" onClick={handleSignUp}>
          <p>Don't have an account?</p>
          <p className="blue-sign">Sign Up</p>
        </div>

      </div>
      <div className="login-img">
        <img src="/static/login.jpg" alt="" />
      </div>

      <button
        type="button"
        className="login-close-btn"
        onClick={handleSignUpExit}
        aria-label="Close login modal"
      >
        <CiCircleRemove />
      </button>

    </div>
  );
};

export default connect()(LoginModal);
