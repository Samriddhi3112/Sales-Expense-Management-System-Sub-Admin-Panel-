import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateNavName } from "../../reduxToolkit/Slices/navbarSlice";
import { fetchProject } from "../../reduxToolkit/Slices/project";
import Pagination from "react-js-pagination";

const Project = () => {
  const dispatch = useDispatch();
  const { projectData } = useSelector((state) => state.project);
  console.log("PD", projectData);
  const [activePage, updateActivePage] = useState(1);
  const [serialNo, updateSerialNo] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(fetchProject({ page: activePage, searchQuery }));
    dispatch(updateNavName("Assigned Projects"));
  }, [dispatch, activePage, searchQuery]);

  const handlePageChange = (pageNumber) => {
    dispatch(fetchProject(pageNumber));
    updateActivePage(pageNumber);
    updateSerialNo((pageNumber - 1) * 10 + 1);
  };

  useEffect(() => {
    updateSerialNo((activePage - 1) * 10 + 1);
  }, [activePage]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    updateActivePage(1);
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
            {/* <div className="CustomSearch">
              <input
                type="text"
                className="form-control"
                placeholder="Search"
                // value={searchQuery}
                // onChange={handleSearchChange}
              />
              <i className="fa-solid fa-filter" />
            </div> */}
            {/* <Link to='/addProject' data-toggle="modal" data-target="#AddProjectModal" className="Button-invoice">Add Project</Link> */}
          </div>
        </div>
        <div className="Small-Wrapper">
          <div className="TableList mt-4">
            <table style={{ width: "200%" }}>
              <thead>
                <tr>
                  <th>Sr.No.</th>
                  <th>Artixio Entity</th>
                  <th>Account Manager</th>
                  <th>Client Name</th>
                  <th>Client Contact</th>
                  <th>Invoicing Email</th>
                  <th>Project Title</th>
                  <th>Department</th>
                  <th>Project Model</th>
                  <th>Billing Type</th>
                  <th>Contract Type</th>
                  <th>Project ID</th>
                  <th>Client Project Reference ID</th>
                  <th>PO / WO Number</th>
                  <th>Billing Type</th>
                  <th>Project Start Date</th>
                  <th>Project End Date</th>
                  <th>Vendor Details</th>
                  <th>Assign Vendors</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(projectData?.data?.result) &&
                projectData.data.result.length > 0 ? (
                  projectData.data.result.map((project, index) => (
                    <tr key={project._id}>
                      <td>{(activePage - 1) * 10 + index + 1}</td>
                      <td>{project?.entity?.[0].entityName || "N/A"}</td>
                      <td>{project?.admins?.[0].fullName || "N/A"}</td>
                      <td>{project?.clients?.[0].clientName || "N/A"}</td>
                      <td>{project?.clients?.[0].contactPhone || "N/A"}</td>
                      <td>{project?.clients?.[0].contactEmail || "N/A"}</td>
                      <td>{project?.projectName || "N/A"} </td>
                      <td>
                        {project.departments?.[0]?.departmentName || "N/A"}
                      </td>
                      <td>{project?.projectModelName || "N/A"}</td>
                      <td>{project?.billingType || "N/A"}</td>
                      <td>{project?.contractType || "N/A"}</td>
                      <td>{project?.projectNo || "N/A"}</td>
                      <td>{project?.clientProjectReferenceId || "N/A"}</td>
                      <td>{project?.poNumber || "N/A"}</td>
                      {/* <td>{project?.departments?.[0].departmentName}</td> */}
                      <td>{project?.billingType || "N/A"}</td>
                      <td>{project?.startDate || "N/A"}</td>
                      <td>{project?.endDate || "N/A"}</td>
                      <td>{project?.countries?.[0] || "N/A"}</td>
                      <td>{project?.vendors?.[0]?.vendorName || "N/A"}</td>
                      <td>
                        <div class="Actions">
                          <Link
                            to="/project/project-details"
                            class="Blue"
                            state={project}
                          >
                            <i class="fa fa-eye"></i>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" style={{ textAlign: "center" }}>
                      No Project available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="PaginationBox">
            <div className="PaginationRight">
              <ul>
                {projectData?.data?.total > 0 && (
                  <Pagination
                    activePage={activePage}
                    itemsCountPerPage={10}
                    totalItemsCount={projectData?.data?.total}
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
    </>
  );
};

export default Project;
