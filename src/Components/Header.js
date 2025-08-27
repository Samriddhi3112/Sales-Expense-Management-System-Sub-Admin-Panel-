import React, { useEffect, useState } from "react";
import { useSidenav } from "../context/SidenavContext";
import threeLine from "../assets/images/three-line-white.png";
import user from "../assets/images/user.png";
import {
  fetchProfile,
  logoutUser,
  fetchNotification,
} from "../reduxToolkit/Slices/auth";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

const Header = () => {
  const { isOpen, toggleSidenav, selectedOption } = useSidenav();
  const selector = useSelector((e) => e.navbarData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const notification = useSelector(
    (state) => state.auth.notification?.data?.result
  );
  const profile = useSelector((state) => state.auth.profile);
  const unreadNotifications =
    notification?.filter((item) => item.isRead === false) || [];
  const unreadCount = unreadNotifications.length;

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchNotification());
  }, [dispatch]);

  const handleLogoutClick = () => {
    setIsModalOpen(true);
  };

  const handleLogoutConfirm = async () => {
    try {
      localStorage.removeItem("AdminData");
      localStorage.removeItem("token");
      await dispatch(logoutUser()).unwrap();
      console.clear();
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
      <div className="Header">
        <div className="HeaderLeft">
          {/* <Link to>
            <img className="three-line" src={threeLine} />
          </Link> */}
          <h2 className="heading">{selector?.name}</h2>
        </div>
        <div className="Navigation">
          <div style={{ position: "relative", marginRight: "20px" }}>
            <button
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasRight"
              aria-controls="offcanvasRight"
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <i
                className="fa-regular fa-bell"
                style={{ fontSize: "20px", color: "#333" }}
              ></i>
              {unreadCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-6px",
                    right: "-6px",
                    background: "red",
                    color: "white",
                    borderRadius: "50%",
                    fontSize: "10px",
                    padding: "2px 6px",
                  }}
                >
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
          <div className="Avater">
            <a href="javascript:void(0);">
              {/* <span class="admin-name"> Admin </span>&nbsp; */}
              <figure>
                <img src={user} />
              </figure>
            </a>
            <ul>
              <li>
                <figure>
                  <img src={user} />
                </figure>
                <h4>
                  {profile?.data?.userName} <br />
                  <span>Administrator</span>
                </h4>
              </li>
              {/* <li>
        <a href="personal-account.html">
          <span><i class="fa fa-user"></i></span>
          Profile
        </a>
      </li> */}
              <li>
                <a
                  onClick={handleLogoutClick}
                  data-toggle="modal"
                  data-target="#LogoutModal"
                >
                  <span>
                    <i className="fa fa-sign-out" />
                  </span>
                  Logout
                </a>
              </li>
            </ul>
          </div>
          {/* <div class="clear"></div> */}
        </div>
      </div>
      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="offcanvasRight"
        aria-labelledby="offcanvasRightLabel"
        style={{
          width: "350px",
          background: "#fff",
          boxShadow: "-4px 0 10px rgba(0,0,0,0.1)",
          transition: "transform 0.3s ease-in-out",
          zIndex: 1050,
        }}
      >
        <div
          className="offcanvas-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px",
            borderBottom: "1px solid #eee",
          }}
        >
          <h5 id="offcanvasRightLabel" style={{ margin: 0 }}>
            Notifications
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
            style={{
              border: "none",
              background: "transparent",
              fontSize: "20px",
              cursor: "pointer",
            }}
          >
            ×
          </button>
        </div>
        <div
          className="offcanvas-body"
          style={{
            padding: "15px",
            maxHeight: "calc(100vh - 60px)",
            overflowY: "auto",
          }}
        >
          {unreadNotifications.length > 0 ? (
            unreadNotifications.map((noti) => (
              <div
                key={noti._id}
                style={{
                  borderBottom: "1px solid #eee",
                  marginBottom: "10px",
                  paddingBottom: "10px",
                }}
              >
                <strong style={{ fontSize: "14px" }}>{noti.title}</strong>
                <p style={{ margin: "5px 0", fontSize: "13px" }}>{noti.body}</p>
                <small style={{ color: "#999", fontSize: "12px" }}>
                  {new Date(noti.createdAt).toLocaleString()}
                </small>
              </div>
            ))
          ) : (
            <p style={{ fontSize: "14px" }}>No new notifications.</p>
          )}
        </div>
      </div>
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

export default Header;
