import React from 'react';
import Background from '../../assets/images/login-left.png';
import Success from '../../assets/images/Success.png'
import { Link } from "react-router-dom";

const LoginSuccess = () => {
  return (
    <div className="SuccessArea" style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #eae6f7, #fdfcff)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}>
  <div className="SuccessBox">
    <aside>
      <span><img height="80px" width="80px" src={Success} /></span>
      <h3>Awesome!</h3>
      <h5>Your Password has been changed successfully !</h5>
      <Link to="/" style={{width: '100%'}} className="Login mt-4" >Login Again</Link>
    </aside>
  </div> 
</div>

  )
}

export default LoginSuccess