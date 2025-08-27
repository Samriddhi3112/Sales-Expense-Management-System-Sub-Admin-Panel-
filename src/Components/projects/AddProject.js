// import React from "react";
// import { useDispatch } from "react-redux";
// import { useLocation } from "react-router-dom";

// const AddRevenue = () => {

//   const dispatch=useDispatch();
  
//   return (
//     <>
//       <div className="WrapperBox">
//         <div className="backarrow2">
//           <div className="TitleBox">{/* <h4 class="Title"></h4>   */}</div>
//           <a href="invoice-management.html">
//             <i className="fa fa-long-arrow-left" aria-hidden="true" /> Back
//           </a>
//         </div>
//         <div className="Small-Wrapper">
//           <div className="row">
//             <div className="col-sm-6">
//               <div className="form-group" style={{ marginBottom: "1rem" }}>
//                 <label>Artixio Entity</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Artisio Consulting FZ LLC "
//                   defaultValue="Artisio Consulting FZ LLC "
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group">
//                 <label>Account Manager</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Bayer"
//                   defaultValue="Bayer"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group" style={{ marginBottom: "1rem" }}>
//                 <label>Select Client Name</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="ART010101"
//                   defaultValue="ART010101"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group">
//                 <label>Select Client Contact</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Asia RA"
//                   defaultValue="Asia RA"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group" style={{ marginBottom: "1rem" }}>
//                 <label>Invoicing Email</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="ART/24/015"
//                   defaultValue="ART/24/015"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group">
//                 <label>Project Title </label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="21-12-2024"
//                   defaultValue="21-12-2024"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               {" "}
//               <div className="form-group" style={{ marginBottom: "1rem" }}>
//                 <label>Project Description</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="20-01-2025"
//                   defaultValue="20-01-2025"
//                 />
//               </div>{" "}
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group">
//                 <label>Department</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Overdue"
//                   defaultValue="Overdue"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group" style={{ marginBottom: "1rem" }}>
//                 <label>Project Model</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Oindrila"
//                   defaultValue="Oindrila"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group">
//                 <label>Billing Type</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="€ 10,000.00"
//                   defaultValue="€ 10,000.00"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group">
//                 <label>Contract Type</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Monthly"
//                   defaultValue="Monthly"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* ------------------------------------------ */}

//           <div className="col-sm-6">
//               <div className="form-group">
//                 <label>Project ID</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Bayer"
//                   defaultValue="Bayer"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group" style={{ marginBottom: "1rem" }}>
//                 <label>Client Project Reference ID</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="ART010101"
//                   defaultValue="ART010101"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group">
//                 <label>PO / WO Number</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Asia RA"
//                   defaultValue="Asia RA"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group" style={{ marginBottom: "1rem" }}>
//                 <label>Billing Type</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="ART/24/015"
//                   defaultValue="ART/24/015"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group">
//                 <label>Project Start Date</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="21-12-2024"
//                   defaultValue="21-12-2024"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               {" "}
//               <div className="form-group" style={{ marginBottom: "1rem" }}>
//                 <label>Project End Date</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="20-01-2025"
//                   defaultValue="20-01-2025"
//                 />
//               </div>{" "}
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group">
//                 <label>Project Value</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Overdue"
//                   defaultValue="Overdue"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group" style={{ marginBottom: "1rem" }}>
//                 <label>Countries in Scope</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Oindrila"
//                   defaultValue="Oindrila"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group">
//                 <label>Services in Scope</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="€ 10,000.00"
//                   defaultValue="€ 10,000.00"
//                 />
//               </div>
//             </div>
//             <div className="col-sm-6">
//               <div className="form-group">
//                 <label>Industries</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Monthly"
//                   defaultValue="Monthly"
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="mt-4">
//             <button
//               className="Button-invoice Cancel"
//               style={{ marginRight: "1%" }}
//             >
//               Cancel
//             </button>
//             <button className="Button-invoice">Update</button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default AddRevenue;
