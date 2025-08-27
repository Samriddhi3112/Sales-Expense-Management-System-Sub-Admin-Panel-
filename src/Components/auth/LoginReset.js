import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { resetPassword } from "../../reduxToolkit/Slices/auth";
import { FiEye, FiEyeOff } from "react-icons/fi";
import whitelogo from "../../assets/images/white-logo.png";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const LoginReset = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  console.log("state of reset", state);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("error");

  const { loading, error, success } = useSelector((state) => state.auth);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      setSnackbarMessage("Both password fields are required.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    if (password === confirmPassword) {
      try {
        await dispatch(
          resetPassword({
            email: state,
            newPassword: password,
            confirmPassword,
          })
        );
        setSnackbarMessage("Password changed successfully");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        navigate("/loginsuccess");
      } catch (err) {
        console.error("Password reset failed:", err);
      }
    } else {
      setSnackbarMessage("Passwords do not match");
      setSnackbarOpen(true);
    }
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const toggleConfirmPasswordVisibility = () => {
    setConfirmPasswordVisible(!confirmPasswordVisible);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #eae6f7, #fdfcff)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 0 30px rgba(131, 39, 248, 0.15)",
          textAlign: "center",
        }}
      >
        <img
          src={whitelogo}
          alt="Company Logo"
          style={{ width: "130px", marginBottom: "20px" }}
        />
        <h2
          style={{ color: "#8327F8", fontWeight: "700", marginBottom: "8px" }}
        >
          Reset Password
        </h2>
        <p style={{ color: "#555", fontSize: "14px", marginBottom: "25px" }}>
          Enter the details to change password
        </p>
        <form onSubmit={handleSubmit}>
          <div
            style={{
              marginBottom: "20px",
              position: "relative",
              textAlign: "left",
            }}
          >
            <label
              style={{
                fontSize: "14px",
                fontWeight: "600",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Password
            </label>
            <input
              type={passwordVisible ? "text" : "password"}
              className="form-control"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span
              className="icon"
              onClick={togglePasswordVisibility}
              style={{
                position: "absolute",
                right: "10px",
                top: "70%",
                transform: "translateY(-50%)",
                cursor: "pointer",
              }}
            >
              {passwordVisible ? (
                <FiEyeOff style={{ width: "20px", height: "20px" }} />
              ) : (
                <FiEye style={{ width: "20px", height: "20px" }} />
              )}
            </span>
          </div>
          <div
            style={{
              marginBottom: "20px",
              position: "relative",
              textAlign: "left",
            }}
          >
            <label
              style={{
                fontSize: "14px",
                fontWeight: "600",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Confirm Password
            </label>
            <input
              type={confirmPasswordVisible ? "text" : "password"}
              className="form-control"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <span
              className="icon"
              onClick={toggleConfirmPasswordVisibility}
              style={{
                position: "absolute",
                right: "10px",
                top: "70%",
                transform: "translateY(-50%)",
                cursor: "pointer",
              }}
            >
              {confirmPasswordVisible ? (
                <FiEyeOff style={{ width: "20px", height: "20px" }} />
              ) : (
                <FiEye style={{ width: "20px", height: "20px" }} />
              )}
            </span>
          </div>
          <Snackbar
            open={snackbarOpen}
            autoHideDuration={4000}
            onClose={handleSnackbarClose}
          >
            <Alert
              onClose={handleSnackbarClose}
              severity={snackbarSeverity}
              sx={{ width: "100%" }}
            >
              {snackbarMessage}
            </Alert>
          </Snackbar>
          {success && (
            <div className="success-message">Recovery instructions sent!</div>
          )}
          <button
            type="submit"
            className="Button"
            disabled={loading}
            style={{ width: "341px", marginLeft: "0px", marginRight: "0px" }}
          >
            {loading ? "Changing..." : "Change Password"}
          </button>
          <span className="Button Back mt-2">
            Go back to{" "}
            <Link to="/" style={{ color: "#4F46E5" }}>
              Log in
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
};

export default LoginReset;
