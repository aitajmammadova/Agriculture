import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { resetPassword } from "../services/authService";

function ResetPassword() {
    const { uid, token } = useParams();
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== passwordConfirm) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const data = await resetPassword(
                uid,
                token,
                password,
                passwordConfirm
            );

            setSuccess(data.message);
            setPassword("");
            setPasswordConfirm("");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="reset-password-page">
            <div className="reset-password-card">
                <h2>Reset Password</h2>

                {success ? (
                    <>
                        <p className="forgot-password-success">
                            {success}
                        </p>

                        <button
                            className="forgot-password-submit"
                            onClick={() => navigate("/", { replace: true })}
                        >
                            Back to Home
                        </button>
                    </>
                ) : (
                    <>
                        <p>Create a new password for your account.</p>

                        <form onSubmit={handleSubmit}>
                            <label htmlFor="new-password">
                                New Password
                            </label>

                            <input
                                id="new-password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter new password"
                                autoComplete="new-password"
                                minLength={8}
                                required
                            />

                            <label htmlFor="confirm-password">
                                Confirm Password
                            </label>

                            <input
                                id="confirm-password"
                                type="password"
                                value={passwordConfirm}
                                onChange={(e) => setPasswordConfirm(e.target.value)}
                                placeholder="Confirm new password"
                                autoComplete="new-password"
                                required
                            />

                            {error && (
                                <p className="forgot-password-error" role="alert">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="forgot-password-submit"
                                disabled={loading}
                            >
                                {loading ? "Resetting..." : "Reset Password"}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </section>
    );
}

export default ResetPassword;