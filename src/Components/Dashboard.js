import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDetails } from "../reduxToolkit/Slices/dashboard";
import img from "../assets/images/dashboard-purple.png";
import calendar from "../assets/images/calendar.png";
import { Link } from "react-router-dom";

const Section = ({ title, children }) => (
  <div className="Section my-4">
    <div className="TitleBox d-flex justify-content-between align-items-center mb-3">
      <h4 className="Title" style={{ fontSize: "20px", fontWeight: 600 }}>
        {title}
      </h4>
    </div>
    <div className="TableList table-responsive">{children}</div>
  </div>
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const [selectedFilter, setSelectedFilter] = React.useState("Last7Days");
  const dashboard = useSelector(
    (state) => state.dashboard?.dashboard?.data || {}
  );

  useEffect(() => {
    dispatch(fetchDetails("Last7Days"));
  }, [dispatch]);

  const handleFilterChange = (e) => {
    const value = e.target.value;
    setSelectedFilter(value);
    dispatch(fetchDetails(value));
  };

  return (
    <>
      <div className="WrapperArsea">
        <div className="WrapperBox">
          <div className="Small-Wrapper">
            <div className="TitleBox">
              <h4
                className="Title"
                style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  color: "#2c3e50",
                }}
              >
                📊 Dashboard
              </h4>
              <div className="form-group mb-0">
                <label>Duration</label>
                <select
                  className="form-control"
                  value={selectedFilter}
                  onChange={handleFilterChange}
                >
                  <option value="Today">Today</option>
                  <option value="Yesterday">Yesterday</option>
                  <option value="Last7Days">Last 7 Days</option>
                  <option value="Year">Year</option>
                </select>
              </div>
            </div>
            <div className="DriverCountList mt-4">
              <ul className="d-flex flex-wrap gap-4">
                {[
                  { label: "Total Projects", value: dashboard?.totalProjects },
                  {
                    label: "Active Projects",
                    value: dashboard?.totalActiveProjects,
                  },
                  {
                    label: "Completed Projects",
                    value: dashboard?.CompletedProjects,
                  },
                  {
                    label: "Submitted Invoice",
                    value: dashboard?.totalSubmittedInvoice,
                  },
                  { label: "Paid Invoice", value: dashboard?.totalPaidInvoice },
                  {
                    label: "Outstanding Invoice",
                    value: dashboard?.outStandingInvoices,
                  },
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded shadow-sm"
                    style={{
                      flex: "1 1 30%",
                      backgroundColor: "#fdfdfd",
                      borderLeft: "5px solid rgb(131 39 248)",
                    }}
                  >
                    <span className="Icon mb-2 d-block">
                      <img src={img} alt="icon" />
                    </span>
                    <span
                      className="Text d-block mb-1"
                      style={{ fontWeight: 600 }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="Count d-block"
                      style={{ fontSize: "20px", fontWeight: 700 }}
                    >
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <Section title="📁 Project Status">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Start Date</th>
                    <th>Completion Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard?.projectList?.length > 0 ? (
                    <>
                      {dashboard.projectList.slice(0, 5).map((list, index) => (
                        <tr key={list._id || index}>
                          <td>{list?.projectName}</td>
                          <td>
                            <img
                              src={calendar}
                              alt="calendar"
                              className="me-2"
                            />
                            {list?.startDate}
                          </td>
                          <td>{list?.endDate}</td>
                          <td>
                            <span className="NewRed">{list?.status}</span>
                          </td>
                        </tr>
                      ))}
                      <tr>
                        <td colSpan={4}>
                          <Link to="/project">Show all</Link>
                        </td>
                      </tr>
                    </>
                  ) : (
                    <tr>
                      <td colSpan={4} className="text-center text-muted">
                        No project found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </Section>

            {/* <div className="TableList mt-4">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Start Date</th>
                    <th>Completion Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard?.projectList?.map((project, index) => (
                    <tr key={project._id || index}>
                      <td>
                        <span className="Black">
                          {project.projectName} <br />
                        </span>
                      </td>
                      <td>
                        <img src={calendar} alt="calendar" />
                        <span className="NewGrey">{project.startDate}</span>
                      </td>
                      <td>
                        <img src={calendar} alt="calendar" />
                        <span className="NewGrey">{project.endDate}</span>
                      </td>
                      <td>
                        <span className="NewRed">{project.status}</span>
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <th colSpan={4}>
                      <a style={{ color: "#000" }} href="#">Show all</a>
                    </th>
                  </tr>
                </tbody>
              </table>
            </div> */}

            {/* <div className="TitleBox m-4">
              <h4 className="Title-a">Invoice Status</h4>
              <div className="form-group">
                <select className="form-control">
                  <option>Project</option>
                  <option value="Today">Project</option>
                </select>
              </div>
            </div>
            <div className="TableList">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Submitted On</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <img src={icon1} alt />
                      <span className="Black">Laptop Repair Services</span>
                    </td>
                    <td>
                      <img src={calendar} alt />
                      <span className="NewGrey">21 Apr 2024</span>
                    </td>
                    <td>
                      <span className="NewGreen">Approved</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <img src={icon2} alt />
                      <span className="Black">AC Repair Services </span>
                    </td>
                    <td>
                      <img src={calendar} alt />
                      <span className="NewGrey">21 Apr 2024</span>
                    </td>
                    <td>
                      <span className="NewBlue">Re-Correct</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <img src={icon3} alt />
                      <span className="Black">Utility Bill</span>
                    </td>
                    <td>
                      <img src={calendar} alt />
                      <span className="NewGrey">21 Apr 2024</span>
                    </td>
                    <td>
                      <span className="NewOrange">Pending</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <img src={icon4} alt />
                      <span className="Black">Energy Services</span>
                    </td>
                    <td>
                      <img src={calendar} alt />
                      <span className="NewGrey">21 Apr 2024</span>
                    </td>
                    <td>
                      <span className="NewOrange">Pending</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <img src={icon5} alt />
                      <span className="Black">Laptop Repair Services </span>
                    </td>
                    <td>
                      <img src={calendar} alt />
                      <span className="NewGrey">21 Apr 2024</span>
                    </td>
                    <td>
                      <span className="NewGreen">Approved</span>
                    </td>
                  </tr>
                  <tr>
                    <th colSpan={4}>
                      <a style={{ color: "#000" }} href="#">
                        Show all
                      </a>
                    </th>
                  </tr>
                </tbody>
              </table>
            </div> */}
            {/* <div className="row m-4">
              <div className="col-lg-8">
                <div className="CommonGraphBox">
                  <img src={icon6} />
                </div>
              </div>
              <div className="col-lg-4">
                <div className="CommonGraphBox">
                  <img src={icon7} />
                </div>
              </div>
            </div> */}
            <Section title="☑️ Approved Invoices">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Submitted On</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard?.approveInvoiceList?.length > 0 ? (
                    <>
                      {dashboard.approveInvoiceList
                        .slice(0, 5)
                        .map((list, index) => (
                          <tr key={list._id || index}>
                            <td>{list?.project?.[0]?.projectName}</td>
                            <td>
                              <img
                                src={calendar}
                                alt="calendar"
                                className="me-2"
                              />
                              {list?.invoiceDate}
                            </td>
                            <td>{list?.invoiceStatus}</td>
                          </tr>
                        ))}
                      <tr>
                        <td colSpan={4}>
                          <Link to="/expense">Show all</Link>
                        </td>
                      </tr>
                    </>
                  ) : (
                    <tr>
                      <td colSpan={3} className="text-center text-muted">
                        No approved invoices found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </Section>

            <Section title="⏳ Pending Payment Invoices">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Submitted On</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard?.pendingInvoiceList?.length > 0 ? (
                    <>
                      {dashboard.pendingInvoiceList
                        .slice(0, 5)
                        .map((list, index) => (
                          <tr key={list._id || index}>
                            <td>{list?.project?.[0]?.projectName}</td>
                            <td>
                              <img
                                src={calendar}
                                alt="calendar"
                                className="me-2"
                              />
                              {list?.invoiceDate}
                            </td>
                            <td>{list?.invoiceStatus}</td>
                          </tr>
                        ))}
                      <tr>
                        <td colSpan={3}>
                          <a href="#">Show all</a>
                        </td>
                      </tr>
                    </>
                  ) : (
                    <tr>
                      <td colSpan={3} className="text-center text-muted">
                        No invoices found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </Section>

            {/* <div className="TitleBox m-4">
              <h4 className="Title-a">Pending Payment Invoices</h4>
              <div className="form-group">
              </div>
            </div> */}

            <Section title="🔄 Pending for Re-correction">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Submitted On</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard?.recorrectInvoiceList?.length > 0 ? (
                    <>
                      {dashboard.recorrectInvoiceList
                        .slice(0, 5)
                        .map((list, index) => (
                          <tr key={list._id || index}>
                            <td>{list?.project?.[0]?.projectName}</td>
                            <td>
                              <img
                                src={calendar}
                                alt="calendar"
                                className="me-2"
                              />
                              {list?.invoiceDate}
                            </td>
                            <td>{list?.invoiceStatus}</td>
                          </tr>
                        ))}
                      <tr>
                        <td colSpan={3}>
                          <a href="#">Show all</a>
                        </td>
                      </tr>
                    </>
                  ) : (
                    <tr>
                      <td colSpan={3} className="text-center text-muted">
                        No data found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </Section>
          </div>
        </div>
      </div>
      <div
        className="offcanvas offcanvas-end"
        tabIndex={-1}
        id="offcanvasRight"
        aria-labelledby="offcanvasRightLabel"
      >
        <div className="offcanvas-header">
          <h5 id="offcanvasRightLabel">Notifications</h5>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div className="offcanvas-body bell">
          <div className="notification-container">
            <div className="notification">
              <div className="icon">💰</div>
              <div className="content">
                <p className="title">Cleared an invoice INV001</p>
                <p className="time">Just now</p>
              </div>
            </div>
            <div className="notification">
              <div className="icon">👤</div>
              <div className="content">
                <p className="title">New Project Assignment PR01</p>
                <p className="time">59 minutes ago</p>
              </div>
            </div>
            <div className="notification">
              <div className="icon">🛠️</div>
              <div className="content">
                <p className="title">New Project Assignment PR01</p>
                <p className="time">12 hours ago</p>
              </div>
            </div>
            <div className="notification">
              <div className="icon">📡</div>
              <div className="content">
                <p className="title">New Project Assignment PR01</p>
                <p className="time">Today, 11:59 AM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
