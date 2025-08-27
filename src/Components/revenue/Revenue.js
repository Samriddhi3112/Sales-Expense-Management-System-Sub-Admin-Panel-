import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateNavName } from "../../reduxToolkit/Slices/navbarSlice";
import { deleteRevenue, fetchRevenue } from "../../reduxToolkit/Slices/revenue";
import Pagination from "react-js-pagination";

const Revenue = () => {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const [selectedRevenueId, setSelectedRevenueId] = useState(null);
  const { revenueData } = useSelector((state) => state.revenue);
  console.log("rd", revenueData);
  const [activePage, updateActivePage] = useState(1);
  const [serialNo, updateSerialNo] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    dispatch(fetchRevenue({ page: activePage, searchQuery }));
    dispatch(updateNavName("Revenue Management"));
  }, [dispatch, activePage, searchQuery]);

  useEffect(() => {
    updateSerialNo((activePage - 1) * 10 + 1);
  }, [activePage]);

  const handlePageChange = (pageNumber) => {
    dispatch(fetchRevenue(pageNumber));
    updateActivePage(pageNumber);
    updateSerialNo((pageNumber - 1) * 10 + 1);
  };

  const handleDeleteClick = (revenueId) => {
    setSelectedRevenueId(revenueId);
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    if (selectedRevenueId) {
      dispatch(deleteRevenue(selectedRevenueId)).then(() => {
        setSelectedRevenueId(null);
        dispatch(fetchRevenue({ page: activePage }));
        setShowModal(false);
      });
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    updateActivePage(1);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <div className="WrapperBox">
        <div className="Small-Wrapper">
            <div className="CustomFilter">
              <div className="CustomSearch">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                <i className="fa-solid fa-magnifying-glass" />
              </div>
              {/* <div className="form-group">
                <label>&nbsp;</label>
                <button className="Button">Apply</button>
                <button className="Button Cancel">
                  <i className="fa fa-refresh" />
                </button>
              </div> */}
          </div>
        </div>
        <div className="Small-Wrapper">
          <div className="TableList mt-4">
            <table>
              <thead>
                <tr>
                  <th>SL.No.</th>
                  <th>Invoice Number</th>
                  <th>Client Name</th>
                  <th>Project Name</th>
                  <th>Amount</th>
                  {/* <th>Date Raised</th> */}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(revenueData?.data?.list) &&
                revenueData.data.list.length > 0 ? (
                  revenueData.data.list.map((revenue, index) => (
                    <tr key={revenue._id}>
                      <td>{(activePage - 1) * 10 + index + 1}</td>
                      <td>{revenue?.autoInvoiceNo}</td>
                      <td>{revenue?.clientData?.[0].clientName}</td>
                      <td>{revenue?.projectData?.projectName}</td>
                      <td>
                        {revenue?.currency}{" "}
                        {revenue?.currency === "INR"
                          ? Number(revenue?.totalAamount).toLocaleString(
                              "en-IN",
                              {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              }
                            )
                          : Number(revenue?.totalAamount).toFixed(2)}
                      </td>

                      {/* <td>{revenue?.generatedDate }</td> */}
                      {/* <td>{revenue?.invoiceStatus}</td> */}
                      <td>
                        <div className="Actions">
                          {/* <Link
                            to="/revenue/revenue-edit"
                            className="Green"
                            state={revenue}
                          >
                            <i className="fa fa-pencil" />
                          </Link>
                          <button
                            className="Red"
                            onClick={() => handleDeleteClick(revenue._id)}
                            data-toggle="modal"
                            data-target="#DeleteModal"
                            style={{
                              backgroundColor: " #ffffff",
                              color: " #e21818",
                              cursor: "pointer",
                              padding: "0px",
                            }}
                          >
                            <i className="fa fa-trash" />
                          </button> */}
                          <Link
                            to="/revenue/revenue-details"
                            className="Blue"
                            state={revenue}
                          >
                            <i className="fa fa-eye" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" style={{ textAlign: "center" }}>
                      No Revenue available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="PaginationBox">
            <div className="PaginationRight">
              <ul>
                {revenueData?.data?.total > 0 && (
                  <Pagination
                    activePage={activePage}
                    itemsCountPerPage={10}
                    totalItemsCount={revenueData?.data?.total}
                    pageRangeDisplayed={5}
                    onChange={handlePageChange}
                    itemClass="page-item"
                    linkClass="page-link"
                  />
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
      {showModal && (
        <div className="ModalBox">
          <div
            className="modal fade ExtraSmallModal show"
            role="dialog"
            style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <div className="modal-dialog ModalBoxContainer">
              <div className="modal-content">
                <div className="modal-body">
                  <div className="Decline">
                    <button className="CloseModal" onClick={handleCloseModal}>
                      ×
                    </button>
                    <p
                      style={{
                        fontWeight: 700,
                        fontSize: "22px",
                        margin: "0 0 5px",
                        textAlign: "center",
                      }}
                    >
                      Delete
                    </p>
                    <p style={{ margin: "0 0 7px" }}>
                      Are you sure you want to Delete?
                    </p>
                    <div className="logout-button">
                      <button
                        type="button"
                        className="Button"
                        onClick={handleConfirmDelete}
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
                        onClick={handleCloseModal}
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
        </div>
      )}
    </>
  );
};

export default Revenue;
