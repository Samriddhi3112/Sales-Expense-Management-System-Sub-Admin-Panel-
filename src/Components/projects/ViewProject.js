import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { updateNavName } from "../../reduxToolkit/Slices/navbarSlice";

const ViewProject = () => {
  const { state } = useLocation();
  console.log("PS", state);
  const [showAllServices, setShowAllServices] = useState(false);
  const [showAllIndustries, setShowAllIndustries] = useState(false);

  const maxVisible = 1;

  const services = state?.services || [];
  const industries = state?.industries || [];

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(updateNavName("Assigned Projects"));
  }, []);

  const TruncatedText = ({ label, items, itemKey = null, maxLength = 10 }) => {
    const [showAll, setShowAll] = useState(false);

    const isString = typeof items === "string";
    const rawItems = isString ? [items] : items || [];
    const displayItems = itemKey
      ? rawItems.map((item) => item[itemKey])
      : rawItems;

    const firstItem = displayItems.join(", ");
    const shouldTruncate = firstItem.length > maxLength;

    return (
      <p style={{ marginBottom: "10px", display: "flex" }}>
        <strong>{label}:</strong>{" "}
        {displayItems.length === 0 ? (
          <span style={{ color: "#555" }}>No data selected</span>
        ) : !showAll ? (
          <span style={{ color: "#555" }}>
            {shouldTruncate ? `${firstItem.slice(0, maxLength)}...` : firstItem}
            {shouldTruncate && (
              <button
                onClick={() => setShowAll(true)}
                style={{
                  marginLeft: "10px",
                  background: "none",
                  border: "none",
                  color: "#007bff",
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                Read More
              </button>
            )}
          </span>
        ) : (
          <div
            style={{
              borderRadius: "5px",
              background: "#f9f9f9",
              width: "64%",
            }}
          >
            <ul style={{ paddingLeft: "0px", fontSize: "13px" }}>
              {displayItems.map((name, index) => (
                <li key={index} style={{ color: "#555" }}>
                  {name}
                </li>
              ))}
            </ul>
            <button
              onClick={() => setShowAll(false)}
              style={{
                marginTop: "5px",
                background: "none",
                border: "none",
                color: "#007bff",
                cursor: "pointer",
                fontSize: "13px",
              }}
            >
              Read Less
            </button>
          </div>
        )}
      </p>
    );
  };

  return (
    <>
      <div className="WrapperBox">
        <div className="backarrow2">
          <div className="TitleBox">{/* <h4 class="Title"></h4>   */}</div>
        </div>
        <div className="Small-Wrapper">
          <div className="InformationBoxOne">
            <div className="TitleBox">
              <h4 className="Title">Project Details Below</h4>
              <Link to="/project">
                <i className="fa fa-long-arrow-left" aria-hidden="true" /> Back
              </Link>
            </div>
            <div className="Informations">
              <div className="ProfileInfo">
                <article>
                  <aside>
                    <p>
                      <strong> Artixio Entity </strong>
                      <span>{state?.entity?.[0].entityName}</span>
                    </p>
                    <p>
                      <strong>Account Manager </strong>
                      <span>{state?.admins?.[0]?.fullName}</span>
                    </p>
                    <p>
                      <strong> Selected Client Name</strong>
                      <span>{state?.clients?.[0].clientName}</span>
                    </p>
                    <p>
                      <strong>Selected Client Contact </strong>
                      <span>{state?.clients?.[0].contactPhone}</span>
                    </p>
                    <p>
                      <strong> Invoicing Email</strong>
                      <span>{state?.clients?.[0].contactEmail}</span>
                    </p>
                    <p>
                      <strong>Project Title</strong>
                      <span>{state?.projectName}</span>
                    </p>
                    <TruncatedText
                      style={{ display: "flex" }}
                      label="Project Description"
                      items={state?.description}
                      maxLength={10}
                    />
                    <p>
                      <strong> Department</strong>
                      <span>{state?.departments?.[0].departmentName}</span>
                    </p>
                    <p>
                      <strong> Project Model</strong>
                      <span>{state?.projectModelName}</span>
                    </p>
                    <p>
                      <strong>Billing Type </strong>
                      <span>{state?.billingType}</span>
                    </p>
                    <p>
                      <strong>Contract Type </strong>
                      <span>{state?.contractType}</span>
                    </p>
                    <p>
                      <strong>Project ID </strong>
                      <span>{state?.projectNo}</span>
                    </p>
                    <p>
                      <strong> Client Project Reference ID</strong>
                      <span>{state?.clientProjectReferenceId}</span>
                    </p>
                    <p>
                      <strong>PO / WO Number </strong>
                      <span>{state?.poNumber}</span>
                    </p>
                  </aside>
                  <aside>
                    <p>
                      <strong>Project Start Date </strong>
                      <span>{state?.startDate}</span>
                    </p>
                    <p>
                      <strong>Project End Date </strong>
                      <span>{state?.endDate}</span>
                    </p>
                    <p>
                      <strong>Project Value </strong>
                      <span>
                        {state?.currency}{" "}
                        {state?.currency === "INR"
                          ? Number(state?.projectValue).toLocaleString(
                              "en-IN",
                              {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              }
                            )
                          : Number(state?.projectValue).toFixed(2)}
                      </span>
                    </p>
                    <p>
                      <strong> Countries in Scope</strong>
                      <span>{state?.countries?.[0]}</span>
                    </p>
                    <p>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          marginBottom: "10px",
                        }}
                      >
                        <strong style={{ minWidth: "150px" }}>
                          Services in Scope
                        </strong>
                        <div
                          style={{ display: "flex", flexDirection: "column" }}
                        >
                          {services.length === 0 && <span>N/A</span>}
                          {(showAllServices
                            ? services
                            : services.slice(0, maxVisible)
                          ).map((service) => (
                            <span key={service._id}>{service.serviceName}</span>
                          ))}
                          {services.length > maxVisible && (
                            <button
                              type="button"
                              onClick={() =>
                                setShowAllServices(!showAllServices)
                              }
                              style={{
                                padding: "0",
                                border: "none",
                                background: "none",
                                color: "blue",
                                cursor: "pointer",
                                textAlign: "left",
                              }}
                            >
                              {showAllServices ? "Read Less" : "Read More"}
                            </button>
                          )}
                        </div>
                      </div>
                    </p>

                    <p>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          marginBottom: "10px",
                        }}
                      >
                        <strong style={{ minWidth: "150px" }}>
                          Industries
                        </strong>
                        <div
                          style={{ display: "flex", flexDirection: "column" }}
                        >
                          {industries.length === 0 && <span>N/A</span>}
                          {(showAllIndustries
                            ? industries
                            : industries.slice(0, maxVisible)
                          ).map((industry) => (
                            <span key={industry._id}>{industry.name}</span>
                          ))}
                          {industries.length > maxVisible && (
                            <button
                              type="button"
                              onClick={() =>
                                setShowAllIndustries(!showAllIndustries)
                              }
                              style={{
                                padding: "0",
                                border: "none",
                                background: "none",
                                color: "blue",
                                cursor: "pointer",
                                textAlign: "left",
                              }}
                            >
                              {showAllIndustries ? "Read Less" : "Read More"}
                            </button>
                          )}
                        </div>
                      </div>
                    </p>

                    {state?.milestone?.map((mile, index) => (
                      <div key={mile._id}>
                        <p>
                          <strong>Milestone {index + 1}</strong>
                          <span>{mile.milestoneName || "N/A"}</span>
                        </p>
                        <p>
                          <strong>Milestone {index + 1} Date</strong>
                          <span>{mile.milestoneDate || "Select date"}</span>
                        </p>
                        <p>
                          <strong>Milestone {index + 1} Value</strong>
                          <span>
                            {mile.milestoneValue
                              ? ` ${mile.milestoneValue}`
                              : " 0"}
                          </span>
                        </p>
                      </div>
                    ))}
                  </aside>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewProject;
