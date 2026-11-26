
import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const STEPS = { EMAIL: "email", RESET: "reset", DONE: "done" };

function ForgotPassword() {
  const [step,     setStep]     = useState(STEPS.EMAIL);
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [confirm,  setConfirm]  = useState("");
  const [foundUser, setFoundUser] = useState(null);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  /* Step 1 — look up email */
  const handleFindEmail = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await API.get("/users");
      const user = res.data.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      if (user) {
        setFoundUser(user);
        setStep(STEPS.RESET);
      } else {
        setError("No account found with that email address.");
      }
    } catch (err) {
      console.error(err);
      setError("Could not connect to the server. Make sure it is running.");
    } finally {
      setLoading(false);
    }
  };

  /* Step 2 — save new password */
  const handleReset = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await API.patch(`/users/${foundUser.id}`, { password });
      setStep(STEPS.DONE);
    } catch (err) {
      console.error(err);
      setError("Failed to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="form-card">

        {/* ── STEP 1 : Enter Email ── */}
        {step === STEPS.EMAIL && (
          <>
            <div className="form-card-header">
              <h2>🔑 Forgot Password</h2>
              <p>Enter your registered email and we'll let you reset your password.</p>
            </div>

            <div className="form-card-body">
              {error && <div className="alert alert-error">{error}</div>}

              <form onSubmit={handleFindEmail}>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoFocus
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{ width: "100%", padding: "13px" }}
                >
                  {loading ? "Searching…" : "Find My Account →"}
                </button>
              </form>
            </div>

            <div className="form-card-footer">
              Remembered it?{" "}
              <Link to="/login">Back to Login</Link>
            </div>
          </>
        )}

        {/* ── STEP 2 : Set New Password ── */}
        {step === STEPS.RESET && (
          <>
            <div className="form-card-header">
              <h2>🔐 Reset Password</h2>
              <p>
                Account found for <strong>{foundUser?.name}</strong>.<br />
                Choose a new password below.
              </p>
            </div>

            <div className="form-card-body">
              {error && <div className="alert alert-error">{error}</div>}

              <form onSubmit={handleReset}>
                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    placeholder="Min. 4 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoFocus
                  />
                </div>

                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    placeholder="Re-enter new password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    required
                  />
                </div>

                {/* Password match indicator */}
                {confirm && (
                  <div
                    className={`alert ${
                      password === confirm ? "alert-success" : "alert-error"
                    }`}
                    style={{ marginBottom: 16 }}
                  >
                    {password === confirm
                      ? "✅ Passwords match"
                      : "❌ Passwords do not match"}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  style={{ width: "100%", padding: "13px" }}
                >
                  {loading ? "Saving…" : "✅ Reset Password"}
                </button>
              </form>
            </div>

            <div className="form-card-footer">
              <button
                className="btn-ghost btn-sm"
                onClick={() => { setStep(STEPS.EMAIL); setError(""); }}
                style={{ background: "none", border: "none", color: "var(--primary)", cursor: "pointer", padding: 0 }}
              >
                ← Use a different email
              </button>
            </div>
          </>
        )}

        {/* ── STEP 3 : Success ── */}
        {step === STEPS.DONE && (
          <>
            <div className="form-card-header">
              <h2>🎉 Password Reset!</h2>
              <p>Your password has been updated successfully.</p>
            </div>

            <div className="form-card-body" style={{ textAlign: "center" }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
              <p style={{ marginBottom: 24, color: "var(--text-muted)" }}>
                You can now log in with your new password.
              </p>
              <Link to="/login">
                <button className="btn-accent" style={{ padding: "12px 28px" }}>
                  Go to Login →
                </button>
              </Link>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default ForgotPassword;
