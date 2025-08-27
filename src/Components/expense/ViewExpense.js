import React, { useEffect, useState } from "react";
import { updateNavName } from "../../reduxToolkit/Slices/navbarSlice";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { updateStatus } from "../../reduxToolkit/Slices/expense";
import { raiseConcern } from "../../reduxToolkit/Slices/expense"; 
import { Link } from "react-router-dom";

const ViewExpense = () => {
  const { state } = useLocation();
  const [invoiceStatus, setInvoiceStatus] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [comment, setComment] = useState("");
  console.log("state of expense", state);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(updateNavName("Expense Management"));
  }, [dispatch]);

  const handleSendConcern = () => {
    const payload = {
      invoiceId: state._id,
      concernComment: comment,
    };
    dispatch(raiseConcern(payload));
    console.log("Concern sent:", comment);
    setShowModal(false);
    setComment("");
  };

  const handleUpdateStatus = (e) => {
    const selectedStatus = e.target.value;
    setInvoiceStatus(selectedStatus);

    if (["paid", "pending", "recorrected"].includes(selectedStatus)) {
      const payload = {
        id: state._id,
        invoicestatus: selectedStatus,
      };
      dispatch(updateStatus(payload));
    }
  };

  // const handleDownload = async () => {
  //   try {
  //     const fileUrl = state.uploadInvoice;
  //     const response = await fetch(fileUrl);

  //     if (!response.ok) {
  //       throw new Error("File could not be fetched");
  //     }

  //     const blob = await response.blob();
  //     const contentDisposition = response.headers.get("Content-Disposition");

  //     // Try to extract filename from Content-Disposition if available
  //     let filename = `invoice-${state?.entity?.[0]?.invoiceNo || "file"}`;

  //     if (contentDisposition && contentDisposition.includes("filename=")) {
  //       const match = contentDisposition.match(/filename="?(.+?)"?$/);
  //       if (match) {
  //         filename = match[1];
  //       }
  //     } else {
  //       // fallback: guess extension from blob type
  //       const extension = blob.type.split("/")[1] || "file";
  //       filename += `.${extension}`;
  //     }

  //     const blobURL = window.URL.createObjectURL(blob);
  //     const a = document.createElement("a");
  //     a.href = blobURL;
  //     a.download = filename;
  //     document.body.appendChild(a);
  //     a.click();
  //     a.remove();
  //     window.URL.revokeObjectURL(blobURL);
  //   } catch (error) {
  //     console.error("Download error:", error);
  //     alert("Failed to download the file.");
  //   }
  // };

  const handleDownload = async () => {
    try {
      const fileUrl = state.uploadInvoice;
      const response = await fetch(fileUrl);

      if (!response.ok) {
        throw new Error("File could not be fetched");
      }

      const blob = await response.blob();
      const contentDisposition = response.headers.get("Content-Disposition");

      // Map MIME types to proper extensions
      const mimeExtensionMap = {
        "application/pdf": "pdf",
        "image/jpeg": "jpg",
        "image/png": "png",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
          "xlsx",
        "application/vnd.ms-excel": "xls",
      };

      // Default filename
      let filename = `invoice-${state?.entity?.[0]?.invoiceNo || "file"}`;

      // Try to extract filename from Content-Disposition
      if (contentDisposition && contentDisposition.includes("filename=")) {
        const match = contentDisposition.match(/filename="?(.+?)"?$/);
        if (match) {
          filename = match[1];
        }
      } else {
        const extension = mimeExtensionMap[blob.type] || "file";
        filename += `.${extension}`;
      }

      const blobURL = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobURL;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(blobURL);
    } catch (error) {
      console.error("Download error:", error);
      alert("Failed to download the file.");
    }
  };
  
  return (
    <>
      <div className="WrapperBox">
        <div className="backarrow2">
          <div className="TitleBox">{/* <h4 class="Title"></h4>   */}</div>
          <Link to="/expense">
            <i className="fa fa-long-arrow-left" aria-hidden="true" /> Back
          </Link>
        </div>
        <div className="Small-Wrapper">
          <div className="FilterArea">
            <div className="FilterLeft"></div>
            <div className="FilterRight">
              <div className="form-group">
                <label>Search</label>
                <select className="form-control">
                  <option>Select </option>
                  <option value="Today">Vender Name</option>
                  <option value="Week">Invoice Number</option>
                  <option value="Month">Date Range</option>
                </select>
              </div>
              <div className="form-group">
                <label>&nbsp;</label>
                <button className="Button">Apply</button>
                <button className="Button Cancel">
                  <i className="fa fa-refresh" />
                </button>
              </div>
              {/* <a href="expenses-management-notification.html">
                <img src={bell} alt />
              </a> */}
            </div>
          </div>
        </div>
        <div className="Small-Wrapper">
          <div className="InformationBox">
            <div className="TitleBox">
              <h4 className="Title">Vendor Detail</h4>
            </div>
            <div className="Informations">
              <div className="ProfileInfo">
                <article>
                  <aside>
                    <p>
                      <strong>Invoice Number </strong>
                      <span>{state?.invoiceId}</span>
                    </p>
                    <p>
                      <strong>Vendor Name</strong>
                      <span>{state?.vendorData?.[0].vendorName}</span>
                    </p>
                    <p>
                      <strong>Project Name</strong>
                      <span>{state?.projectData?.projectName}</span>
                    </p>
                  </aside>
                  <aside>
                    <p>
                      <strong>Amount</strong>
                      <span>{state?.totalAmount}</span>
                    </p>
                    <p>
                      <strong>Status</strong>
                      <span>{state?.invoiceStatus}</span>
                    </p>
                    <p>
                      <strong>Date Raised</strong>
                      <span>{state?.invoiceDate}</span>
                    </p>
                  </aside>
                </article>
              </div>
            </div>
          </div>
          {state?.uploadInvoice ? (
            <a
              className="Button"
              style={{ marginTop: "10px", marginRight: "1%" }}
              onClick={handleDownload}
            >
              Download Invoice PDF
            </a>
          ) : (
            <p style={{ marginTop: "10px", color: "gray" }}>
              No invoice file available
            </p>
          )}

          <a
            className="Button"
            style={{ marginRight: "1%", cursor: "pointer" }}
            onClick={() => setShowModal(true)}
          >
            Raise concern
          </a>
          <select
            className="Button"
            // value={state?.invoiceStatus}
            onChange={(e) => setInvoiceStatus(e.target.value)}
            onClick={handleUpdateStatus}
          >
            <option value="">Update Status</option>
            <option value="paid">Paid</option>
            {state?.invoiceStatus !== "paid" && (
              <option value="pending">Pending</option>
            )}
            <option value="recorrected">Recorrect</option>
          </select>
        </div>
      </div>
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              backgroundColor: "#fff",
              padding: "20px",
              borderRadius: "8px",
              minWidth: "300px",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Raise Concern</h3>
            <br />
            <textarea
              rows="5"
              style={{ width: "100%", marginBottom: "15px" }}
              placeholder="  Enter your concern here..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <button
              className="Button"
              onClick={handleSendConcern}
              disabled={!comment.trim()}
            >
              Send
            </button>
            <button
              className="Button Cancel"
              style={{ marginLeft: "10px" }}
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ViewExpense;