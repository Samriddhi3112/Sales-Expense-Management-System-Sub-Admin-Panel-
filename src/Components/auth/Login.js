// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { loginUser } from "../../reduxToolkit/Slices/auth";
// import { Link, useNavigate } from "react-router-dom";
// import whitelogo from "../../assets/images/white-logo.png";
// import { FiEye, FiEyeOff } from "react-icons/fi";
// import Snackbar from "@mui/material/Snackbar";
// import MuiAlert from "@mui/material/Alert";
// import "../../assets/css/style-1.css";
// import Background from "../../assets/images/login-left.png";
// import { generateFCMToken } from "../../Firebase";

// const Alert = React.forwardRef(function Alert(props, ref) {
//   return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
// });

// const Login = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { isAuthenticated, loading } = useSelector((state) => state.auth);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [formError, setFormError] = useState("");
//   const [snackbarOpen, setSnackbarOpen] = useState(false);
//   const [snackbarMessage, setSnackbarMessage] = useState("");
//   const [snackbarSeverity, setSnackbarSeverity] = useState("error");
//   const [rememberMe, setRememberMe] = useState(false);

//   useEffect(() => {
//     const savedEmail = localStorage.getItem("rememberEmail");
//     const savedPassword = localStorage.getItem("rememberPassword");
//     if (savedEmail && savedPassword) {
//       setEmail(savedEmail);
//       setPassword(savedPassword);
//       setRememberMe(true);
//     }
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Validation
//     if (!email) {
//       setSnackbarMessage("Email is required");
//       setSnackbarOpen(true);
//       return;
//     }
//     if (!password) {
//       setSnackbarMessage("Password is required");
//       setSnackbarOpen(true);
//       return;
//     }
//     try {
//       const deviceToken = await generateFCMToken(); 
//       const res = await dispatch(loginUser({  email, password, deviceToken }));

//       if (res?.payload?.code === 200 && res.payload.data._id) {
//         if (rememberMe) {
//           localStorage.setItem("rememberEmail", email);
//           localStorage.setItem("rememberPassword", password);
//         } else {
//           localStorage.removeItem("rememberEmail");
//           localStorage.removeItem("rememberPassword");
//         }
//         setSnackbarMessage("Login Successfully.");
//         setSnackbarSeverity("success");
//         setSnackbarOpen(true);
//         navigate("/dashboard");
//         return;
//       } else {
//         setSnackbarMessage(
//           "Authentication failed. Please check your credentials."
//         );
//         setSnackbarOpen(true);
//       }
//     } catch (err) {
//       setSnackbarMessage("Something went wrong. Please try again later.");
//       setSnackbarOpen(true);
//     }
//   };

//   const togglePasswordVisibility = () => {
//     setPasswordVisible(!passwordVisible);
//   };

//   const handleSnackbarClose = () => {
//     setSnackbarOpen(false);
//   };

//   return (
//     <div className="LoginArea ">
//       <div className="LoginBox">
//         <div
//           className="LoginRight"
//           style={{
//             backgroundImage: `url(${Background})`,
//             backgroundSize: "cover",
//           }}
//         >
//           <figure>
//             <img src={whitelogo} alt="Logo" />
//           </figure>
//           {/* <div style={{ margin: "180px 20px" }}>
//             <h2>Lorem ipsum dolor sit amet</h2>
//             <p style={{ paddingTop: 20 }}>
//               Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
//               rerum voluptatibus
//               <br />
//               quos adipisci cupiditate ducimus doloribus accusamus nulla dicta
//               aperiam, possimus dolores unde illum pariatur!
//             </p>
//           </div> */}
//         </div>

//         <div className="LoginLeft">
//           <h2>Welcome back!</h2>
//           <h6>Please enter your details to access your account.</h6>

//           <form onSubmit={handleSubmit}>
//             <div className="form-group">
//               <label style={{ fontSize: "15px", fontWeight: "700" }}>
//                 Email
//               </label>
//               <input
//                 type="email"
//                 placeholder="Enter Email"
//                 className="form-control"
//                 value={email}
//                 onInput={(e) => {
//                   if (e.target.value.startsWith(" ")) {
//                     e.target.value = e.target.value.slice(1);
//                     setEmail(e.target.value);
//                   } else {
//                     setEmail(e.target.value);
//                   }
//                 }}
//               />
//             </div>

//             <div className="form-group" style={{ position: "relative" }}>
//               <label style={{ fontSize: "15px", fontWeight: "700" }}>
//                 Password
//               </label>
//               <input
//                 type={passwordVisible ? "text" : "password"}
//                 placeholder="Enter Password"
//                 className="form-control"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//               <span
//                 className="icon"
//                 onClick={togglePasswordVisibility}
//                 style={{
//                   position: "absolute",
//                   right: "10px",
//                   top: "70%",
//                   transform: "translateY(-50%)",
//                   cursor: "pointer",
//                 }}
//               >
//                 {passwordVisible ? (
//                   <FiEyeOff style={{ width: "20px", height: "20px" }} /> // Closed eye icon
//                 ) : (
//                   <FiEye style={{ width: "20px", height: "20px" }} /> // Open eye icon
//                 )}
//               </span>
//             </div>

//             <div className="Checkboxs">
//               <label className="CheckBox">
//                 Remember Me
//                 <input
//                   type="checkbox"
//                   checked={rememberMe}
//                   onChange={() => setRememberMe(!rememberMe)}
//                 />
//                 <span className="checkmark" />
//               </label>
//               <Link to="/loginforgot" style={{ fontWeight: "bold" }}>
//                 Forgot password?
//               </Link>
//             </div>

//             <button type="submit" className="Button" disabled={loading}>
//               {loading ? "Logging In..." : "Log In"}
//             </button>
//           </form>
//         </div>
//       </div>
//       <Snackbar
//         open={snackbarOpen}
//         autoHideDuration={4000}
//         onClose={handleSnackbarClose}
//       >
//         <Alert
//           onClose={handleSnackbarClose}
//           severity="error"
//           sx={{ width: "100%" }}
//         >
//           {snackbarMessage}
//         </Alert>
//       </Snackbar>
//     </div>
//   );
// };

// export default Login;
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../reduxToolkit/Slices/auth";
import { Link, useNavigate } from "react-router-dom";
import whitelogo from "../../assets/images/Logo.png"; 
import { FiEye, FiEyeOff } from "react-icons/fi";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import { generateFCMToken } from "../../Firebase";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("error");

  useEffect(() => {
    const storedEmail = localStorage.getItem("rememberedEmail");
    const storedPassword = localStorage.getItem("rememberedPassword");
    if (storedEmail) {
      setEmail(storedEmail);
      if (storedPassword) {
        setPassword(storedPassword);
      }
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      showSnackbar("Email is required", "error");
      return;
    }
    if (!password) {
      showSnackbar("Password is required", "error");
      return;
    }

    try {
      const deviceToken = await generateFCMToken();

      const res = await dispatch(loginUser({ email, password, deviceToken }));

      if (res?.payload?.code === 200 && res.payload.data._id) {
        localStorage.setItem("AdminData", JSON.stringify(res.payload));
        showSnackbar("Login Successful", "success");

        if (rememberMe) {
          localStorage.setItem("rememberedEmail", email);
          localStorage.setItem("rememberedPassword", password);
        } else {
          localStorage.removeItem("rememberedEmail");
          localStorage.removeItem("rememberedPassword");
        }

        navigate("/dashboard");
      } else {
        showSnackbar("Authentication failed. Please check your credentials.");
      }
    } catch (err) {
      showSnackbar("Something went wrong. Please try again later.");
    }
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const showSnackbar = (message, severity = "error") => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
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
        <h2 style={{ color: "#8327F8", fontWeight: "700", marginBottom: "8px" }}>
          Welcome Back!
        </h2>
        <p style={{ color: "#555", fontSize: "14px", marginBottom: "25px" }}>
          Please enter your credentials to continue.
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px", textAlign: "left" }}>
            <label style={{ fontSize: "14px", fontWeight: "600", display: "block", marginBottom: "6px" }}>
              Email
            </label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onInput={(e) => {
                const val = e.target.value;
                setEmail(val.startsWith(" ") ? val.trimStart() : val);
              }}
              style={{
                width: "100%",
                padding: "10px 12px",
                fontSize: "15px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                color:"#404040"
              }}
            />
          </div>

          <div style={{ marginBottom: "20px", position: "relative", textAlign: "left" }}>
            <label style={{ fontSize: "14px", fontWeight: "600", display: "block", marginBottom: "6px" }}>
              Password
            </label>
            <input
              type={passwordVisible ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                fontSize: "15px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                color:"#404040"
              }}
            />
            <span
              onClick={togglePasswordVisibility}
              style={{
                position: "absolute",
                right: "12px",
                top: "38px",
                cursor: "pointer",
              }}
            >
              {passwordVisible ? <FiEye size={20} color="#8327F8" /> : <FiEyeOff size={20} color="#8327F8" />}
            </span>
          </div>

          <div
            style={{
              marginBottom: "20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "14px",
            }}
          >
            <label style={{ display: "flex", alignItems: "center" }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ marginRight: "8px" }}
              />
              Remember Me
            </label>
            <Link to="/loginforgot" style={{ fontWeight: "600", color: "#8327F8", textDecoration: "none" }}>
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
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
            }}
          >
            {loading ? "Logging In..." : "Log In"}
          </button>
        </form>
      </div>

      <Snackbar open={snackbarOpen} autoHideDuration={4000} onClose={handleSnackbarClose}>
        <Alert onClose={handleSnackbarClose} severity={snackbarSeverity} sx={{ width: "100%" }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Login;
