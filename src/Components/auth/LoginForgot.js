import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { forgotPassword } from "../../reduxToolkit/Slices/auth";
import Background from "../../assets/images/login-left.png";
import whitelogo from "../../assets/images/Logo.png";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const LoginForgot = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [formError, setFormError] = useState("");
  const { loading, error, success } = useSelector((state) => state.auth);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("error");

  const handleSubmit = async (e) => {
    sessionStorage.setItem("email", email);
    console.log("Email stored in session:", email);

    e.preventDefault();

    setFormError("");
    if (email && email.trim() !== "") {
      try {
        const response = await dispatch(forgotPassword(email));

        if (response && response.payload && response.payload.code === 200) {
          console.log("OTP Sent Successfully:", response.payload.message);
          setSnackbarMessage("OTP sent successfully. Check your email.");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);
          navigate("/loginotp", { state: email });
        } else {
          setSnackbarMessage("Please enter a valid email.");
          setSnackbarSeverity("error");
          setSnackbarOpen(true);
        }
      } catch (err) {
        console.error("Error resetting password:", err);
        setSnackbarMessage("An error occurred. Please try again later.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    }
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
          Forgot password?
        </h2>
        <p style={{ color: "#555", fontSize: "14px", marginBottom: "25px" }}>
          Don't worry, we will send you the recovery instructions to your email
          address:
        </p>
        {formError && <div className="error-message">{formError}</div>}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px", textAlign: "left" }}>
            <label
              style={{
                fontSize: "14px",
                fontWeight: "600",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                fontSize: "15px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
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
            style={{
              width: "341px",
              marginLeft: "0px",
              marginRight: "0px",
              fontWeight: "700",
            }}
          >
            {loading ? "Sending..." : "Reset Password"}
          </button>
          <span className="Button Back mt-2" style={{ fontSize: "15px" }}>
            <b style={{color:"black"}}>Go back to </b>
            <Link to="/" style={{ color: "#4F46E5" }}>
              {" "}
              Log in
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
};

export default LoginForgot;
