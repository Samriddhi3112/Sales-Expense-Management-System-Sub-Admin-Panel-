import React, { useEffect, useState } from "react";
import logo from "../assets/images/Logo.png";
import Header from "./Header";
import { useSidenav } from "../context/SidenavContext";
import dashboard from "../assets/images/dashboard-icon.png";
import expenses from "../assets/images/expenses-icon.png";
import invoice from "../assets/images/invoice-icon.png";
import project from "../assets/images/project-icon.png";
import { logoutUser } from "../reduxToolkit/Slices/auth";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import '../assets/css/style.css'

const Sidenavbar = ({children}) => {
  const { isOpen, toggleSidenav, updateSelectedOption } = useSidenav();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState('Dashboard');

  const handleLogoutClick = () => {
    setIsModalOpen(true);
  };

  const getInitialSelectedOption = () => {
    const path = window.location.pathname;
    switch (path) {
      case "/dashboard":
        return "Dashboard"
      case "/viewProject":
        return "Assigned Projects";
      case "/addProject":
        return "Assigned Projects";
      case "/expenses-details":
        return "Expense Management";
      case "/expense":
        return "Expense Management";
      case "/revenue-details":
        return "Revenue Management";
      case "/revenue":
        return "Revenue Management";
      case "/revenue-edit":
        return "Revenue Management";
      case "/project":
        return "Assigned Projects";
    }
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    updateSelectedOption(option);
  };

  useEffect(() => {
    updateSelectedOption(getInitialSelectedOption())
    setSelectedOption(getInitialSelectedOption());
  }, [window.location.pathname]);

  const handleLogoutConfirm = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      navigate("/");
      setIsModalOpen(false);
    } catch (error) {
      console.error("Logout failed:", error);
      setIsModalOpen(false);
    }
  };

  const handleLogoutCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <Header />
      <div className="SidenavBar">
        <div className="Logo">
          <img src={logo} />
        </div>
        <ul>
          <li>
            <NavLink to="/dashboard"
             className={({ isActive }) => isActive ? 'active-link' : ''}
            >
              <span>
                <img src={dashboard} />
              </span>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/expense"
             className={({ isActive }) => isActive ? 'active-link' : ''}
            >
              <span>
                <img className="side-nav-icon" src={expenses} />
              </span>
              Expense Management
            </NavLink>
          </li>
          <li>
            <NavLink to="/revenue"
             className={({ isActive }) => isActive ? 'active-link' : ''}
            >
              <span>
                <img className="side-nav-icon" src={invoice} />
              </span>
              Revenue Management
            </NavLink>
          </li>

          <li>
            <NavLink to="/project"
             className={({ isActive }) => isActive ? 'active-link' : ''}
            >
              <span>
                <img className="side-nav-icon" src={project} />
              </span>
              Assigned Project
            </NavLink>
          </li>
          <li>
            <a
              onClick={handleLogoutClick}
              data-toggle="modal"
              data-target="#LogoutModal"
            >
              <span>
                <i className="fa fa-sign-out"></i>
              </span>{" "}
              logout
            </a>
          </li>
        </ul>
      </div>
      <div className='WrapperArea' style={{marginLeft:isOpen?'265px':'80px'}}>{children}</div>
      {isModalOpen && (
        <div
          className="ModalBox"
          style={{
            position: "fixed",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            zIndex: "100",
          }}
        >
          <div className="modal-dialog ModalBoxContainer">
            <div className="modal-content">
              <div className="modal-body">
                <div className="Decline">
                  <p
                    className="CloseModal"
                    onClick={handleLogoutCancel}
                    style={{ cursor: "pointer" }}
                  >
                    ×
                  </p>
                  <p
                    style={{
                      fontWeight: 700,
                      fontSize: "22px",
                      margin: "0 0 5px",
                      textAlign: "center",
                    }}
                  >
                    Logout
                  </p>
                  <p style={{ margin: "0 0 7px" }}>
                    Are you sure you want to log out?
                  </p>

                  <div className="logout-button">
                    <button
                      type="button"
                      className="Button"
                      onClick={handleLogoutConfirm}
                      style={{
                        width: "40%",
                        margin: "10px 10px 0px",
                        textAlign: "center",
                      }}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      className="Button Cancel"
                      onClick={handleLogoutCancel}
                      style={{
                        width: "40%",
                        margin: "10px 10px 0px",
                        textAlign: "center",
                      }}
                    >
                      No
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidenavbar;