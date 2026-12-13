import { CiCircleRemove } from "react-icons/ci";
import { registerUser } from "../services/authService";
 

import { useState } from "react";
const RegistrationModal = ({
  handleSignUpExit,
   
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [image, setImage] = useState('/static/reg1.jpg')
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
 
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (password !== passwordConfirm) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        email,
        password,
        passwordConfirm,
      });

      setRegistrationSuccess(true);
      setImage("/static/check-email.jpg");
    } catch (err) {
      setError(err.message);
      setRegistrationSuccess(false);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="login-wrapper">
      <div className="login-input">
        {registrationSuccess ? (  
        
          <div className="registration-success">
            <h2 className="h4 regis-succ">Email Confirmation.</h2>
            <p className="p">Thank you for signing up with Organick! We hope you'll enjoy your shopping with us.<br></br>Check your email, please. We've sent a message.</p>
           
          </div>
        ) : (  
          <form method="post" onSubmit={handleSubmit}>
          
            <div className="login-input-head">
              <div className="org">Registration</div>
              <div className="login-input-head-title">
                <p>Welcome Back</p>
                <p className="p login_p">Sign up with your email address and password</p>
              </div>
            </div>
            
            <div className="login-input-title">

              <div className="registr_email">
                <label htmlFor="email">Enter your email</label>
                <input
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                  id="email"
                  name="email"
                  value={email}
                  type="email"
                  placeholder="Enter your email..."
                  required
                />
              </div>

              <div>
                <label htmlFor="password">Create your password</label>
                <input
                  id="password"
                  onChange={(e) => setPassword(e.target.value)}
                  name="password"
                  value={password}
                  type="password"
                  placeholder="Create your password..."
                  required
                />
              </div>

              <div>
                <label htmlFor="passwordConfirm">Confirm your password</label>
                <input
                  onChange={(e) => setPasswordConfirm(e.target.value)}
                  id="passwordConfirm"
                  name="password"
                  value={passwordConfirm}
                  type="password"
                  placeholder="Confirm Password"
                  required
                />
              </div>

                {error && <p className="login-error">{error}</p>}

                <div className="login-button">
                  <button type="submit" disabled={loading}>
                    {loading ? "Signing up..." : "Sign Up"}
                  </button>
                </div>
            </div>
          </form>
        )}
      </div>
      <div className="login-img">
        <img src={image} alt="" />
        <div onClick={handleSignUpExit}>
          <CiCircleRemove />
        </div>
      </div>
 
    </div>
  );

};

export default RegistrationModal;
 
