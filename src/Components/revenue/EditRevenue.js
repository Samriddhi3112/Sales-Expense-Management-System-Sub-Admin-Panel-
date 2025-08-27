import React, { useState, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { editRevenue } from "../../reduxToolkit/Slices/revenue";
import { updateNavName } from "../../reduxToolkit/Slices/navbarSlice";

const EditRevenue = () => {
  const { state } = useLocation();
  console.log("state",state);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [entity, setEntity] = useState(state?.entity?.[0]?.entityName || "");
  const [clientName, setClientName] = useState(state?.clientData?.[0]?.clientName || "");
  const [accountManager, setAccountManager] = useState(state?.clientData?.[0]?.clientName || "");
  const [projectId, setProjectId] = useState(state?.projectData?.projectNo || "");
  const [projectName, setProjectName] = useState(state?.projectData?.projectName || "");
  const [invoiceId, setInvoiceId] = useState(state?.entity?.[0]?.invoiceNo || "");
  const [dueDate, setDueDate] = useState(state?.dueDate || "");
  const [generatedDate, setGeneratedDate] = useState(state?.generatedDate || "");
  const [totalAmount, setTotalAmount] = useState(state?.totalAamount || ""); 
  const [paymentStatus, setPaymentStatus] = useState(state?.invoiceStatus || "");
  const [paymentType, setPaymentType] = useState("Monthly");

  useEffect(() => {
    dispatch(updateNavName("Revenue Management"));
  }, [dispatch]);

  const handleUpdate = () => {
    const updatedData = {
      id: state._id,
      entity,
      clientName,
      accountManager,
      projectId,
      projectName,
      invoiceId,
      dueDate,
      generatedDate,
      totalAmount,
      paymentStatus,
      paymentType,
    };

    dispatch(editRevenue(updatedData));
    navigate("/revenue");
  };

  return (
  <>
    <div className="WrapperBox">
      <div className="backarrow2">
        <div className="TitleBox">{/* <h4 class="Title"></h4> */}</div>
        <Link to="/revenue">
          <i className="fa fa-long-arrow-left" aria-hidden="true" /> Back
        </Link>
      </div>
      <div className="Small-Wrapper">
        <div className="row">
          <div className="col-sm-6">
            <div className="form-group" style={{ marginBottom: "1rem" }}>
              <label>Entity</label>
              <input
                value={entity}
                onChange={(e) => setEntity(e.target.value)}
                type="text"
                className="form-control"
              />
            </div>
          </div>
          <div className="col-sm-6">
            <div className="form-group">
              <label>Client Name</label>
              <input
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                type="text"
                className="form-control"
              />
            </div>
          </div>
          <div className="col-sm-6">
            <div className="form-group" style={{ marginBottom: "1rem" }}>
              <label>Project ID</label>
              <input
                type="text"
                className="form-control"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
              />
            </div>
          </div>
          <div className="col-sm-6">
            <div className="form-group">
              <label>Project Name</label>
              <input
                type="text"
                className="form-control"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
            </div>
          </div>
          <div className="col-sm-6">
            <div className="form-group" style={{ marginBottom: "1rem" }}>
              <label>Invoice ID</label>
              <input
                type="text"
                className="form-control"
                placeholder="ART/24/015"
                value={invoiceId}
                onChange={(e) => setInvoiceId(e.target.value)}
              />
            </div>
          </div>
          <div className="col-sm-6">
            <div className="form-group">
              <label>Invoice Date</label>
              <input
                type="date"
                className="form-control"
                value={generatedDate?.split("T")[0]}
                onChange={(e) => setGeneratedDate(e.target.value)}
                onFocus={(e) => e.target.showPicker && e.target.showPicker()} 
              />
            </div>
          </div>
          <div className="col-sm-6">
            <div className="form-group" style={{ marginBottom: "1rem" }}>
              <label>Due Date</label>
              <input
                type="date"
                className="form-control"
                value={dueDate?.split("T")[0]}
                onChange={(e) => setDueDate(e.target.value)}
                onFocus={(e) => e.target.showPicker && e.target.showPicker()} 
              />
            </div>
          </div>
          {/* <div className="col-sm-6">
            <div className="form-group">
              <label>Payment Status</label>
              <input
                type="text"
                className="form-control"
                value={paymentStatus}
                onChange={(e) => setPaymentStatus(e.target.value)}
              />
            </div>
          </div> */}
          <div className="col-sm-6">
            <div className="form-group" style={{ marginBottom: "1rem" }}>
              <label>Account Manager</label>
              <input
                type="text"
                className="form-control"
                placeholder="Oindrila"
                value={accountManager}
                onChange={(e) => setAccountManager(e.target.value)}
              />
            </div>
          </div>
          <div className="col-sm-6">
            <div className="form-group">
              <label>Amount</label>
              <input
                type="text"
                className="form-control"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
              />
            </div>
          </div>
          <div className="col-sm-6">
            <div className="form-group">
              <label>Payment Type</label>
              <input
                type="text"
                className="form-control"
                placeholder="Monthly"
                value={paymentType}
                onChange={(e) => setPaymentType(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <button
            className="Button-invoice Cancel"
            style={{ marginRight: "1%" }}
            onClick={() => navigate("/revenue")}
          >
            Cancel
          </button>
          <button className="Button-invoice" onClick={handleUpdate}>
            Update
          </button>
        </div>
      </div>
    </div>
  </>
);

};

export default EditRevenue;
