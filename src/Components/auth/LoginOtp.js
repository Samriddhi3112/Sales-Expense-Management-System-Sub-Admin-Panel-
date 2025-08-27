import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { verifyOTP, forgotPassword } from "../../reduxToolkit/Slices/auth";
import Background from "../../assets/images/login-left.png";
import whitelogo from "../../assets/images/Logo.png";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const LoginOtp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const { state } = useLocation();
  const { loading, error, success, email } = useSelector((state) => state.auth);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("error");
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    let timer;
    if (isResendDisabled && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsResendDisabled(false);
    }

    return () => clearInterval(timer);
  }, [isResendDisabled, timeLeft]);

  useEffect(() => {
    if (success) {
      setSnackbarMessage("OTP sent successfully!");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
    } else if (error) {
      setSnackbarMessage(error);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  }, [success, error]);

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    if (value && index < otp.length - 1) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
    setOtp(updatedOtp);
  };

  const handleResend = (e) => {
    e.preventDefault();

    const storedEmail = sessionStorage.getItem("email");

    if (!storedEmail) {
      setSnackbarMessage("Email is missing. Please enter your email again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    console.log("Email retrieved from sessionStorage:", storedEmail);
    setIsResendDisabled(true);
    setTimeLeft(60);
    dispatch(forgotPassword(storedEmail)).then((response) => {
      if (response.payload.code === 200) {
        setSnackbarMessage("OTP resent successfully!");
        setSnackbarSeverity("success");
      } else {
        setSnackbarMessage("Failed to resend OTP. Please try again.");
        setSnackbarSeverity("error");
      }
      setSnackbarOpen(true);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const otpString = otp.join("");
    const otpNumber = Number(otpString);

    if (otpString.length === 6) {
      dispatch(verifyOTP({ email: state, otp: otpNumber }))
        .then((response) => {
          console.log("OTP Verified Successfully:", response);
          console.log("payload", response.payload);

          if (response.payload.code === 200) {
            navigate("/loginreset", { state: state });
          } else if (response.payload.code === 501) {
            console.error("Invalid OTP:", response.payload.message);
            setSnackbarMessage("Invalid OTP. Please try again.");
            setSnackbarOpen(true);
          } else {
            console.error("Unexpected error:", response.payload.message);
            setSnackbarMessage(
              "An unexpected error occurred. Please try again later."
            );
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
          }
        })
        .catch((err) => {
          console.error("OTP verification failed:", err);
          alert("An error occurred. Please try again later.");
        });
    } else {
      console.error("OTP is invalid or incomplete.");
      setSnackbarMessage("Please enter a complete OTP.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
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
          OTP Verification
        </h2>
        <p style={{ color: "#555", fontSize: "14px", marginBottom: "25px" }}>
          OTP has been sent to your email address
        </p>

        <div className="LoginLeft">
          <form onSubmit={handleSubmit}>
            <div className="form-group mt-4">
              <div
                className="OTPBox"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "10px",
                  marginBottom: "30px",
                }}
              >
                {otp.map((value, index) => (
                  <input
                    key={index}
                    id={`otp-input-${index}`}
                    type="text"
                    className="form-control"
                    maxLength={1}
                    value={value}
                    onChange={(e) => handleOtpChange(e, index)}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && value === "") {
                        if (index > 0) {
                          document
                            .getElementById(`otp-input-${index - 1}`)
                            .focus();
                        }
                      }
                    }}
                    autoFocus={index === 0}
                  />
                ))}
              </div>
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
                width: "100%",
                backgroundColor: "#8327F8",
                color: "#fff",
                padding: "12px",
                fontSize: "16px",
                border: "none",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                marginLeft: "0%",
              }}
            >
              Submit
            </button>
          </form>

          <span className="Button Back mt-2">
            <b style={{ color: "black" }}>Didn’t get OTP? </b>
            <button
              onClick={handleResend}
              disabled={isResendDisabled}
              style={{
                border: "none",
                backgroundColor: "white",
                fontWeight: "700",
                color: "blue",
              }}
            >
              {isResendDisabled ? `Wait ${timeLeft}s` : "Resend OTP"}
            </button>
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginOtp;
