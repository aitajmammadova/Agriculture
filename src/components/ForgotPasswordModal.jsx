import { useState } from "react";
import { forgotPassword } from "../services/authService";

function ForgotPasswordModal({ onClose, onBackToLogin }) {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const data = await forgotPassword(email.trim());
            setSuccess(data.message);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="forgot-password-overlay">
            <div className="forgot-password-modal">
                <button
                    type="button"
                    className="forgot-password-close"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    &times;
                </button>

                <h2>Forgot Password?</h2>

                <p>
                    Enter your email address and we will send
                    you a link to reset your password.
                </p>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="reset-email">
                        Email Address
                    </label>

                    <input
                        id="reset-email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />

                    {error && (
                        <p className="forgot-password-error" role="alert">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p className="forgot-password-success" role="status">
                            {success}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="forgot-password-submit"
                        disabled={loading}
                    >
                        {loading ? "Sending..." : "Send Reset Link"}
                    </button>
                </form>

                <button
                    type="button"
                    className="back-to-login"
                    onClick={onBackToLogin}
                >
                    Back to Login
                </button>
            </div>
        </div>
    );
}

export default ForgotPasswordModal;