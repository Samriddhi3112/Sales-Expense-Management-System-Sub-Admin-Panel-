import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateNavName } from "../../reduxToolkit/Slices/navbarSlice";
import { fetchExpenses } from "../../reduxToolkit/Slices/expense";
import bell from "../../assets/images/bell-icon.png";
import Pagination from "react-js-pagination";

const Expense = () => {
  const dispatch = useDispatch();
  const { expenseData } = useSelector((state) => state.expenses);
  const [activePage, updateActivePage] = useState(1);
  const [serialNo, updateSerialNo] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");

  console.log("ed", expenseData);

  useEffect(() => {
    dispatch(fetchExpenses({ page: activePage, searchQuery }));
    dispatch(updateNavName("Expense Management"));
  }, [dispatch, activePage, searchQuery]);

  useEffect(() => {
    updateSerialNo((activePage - 1) * 10 + 1);
  }, [activePage]);

  const handlePageChange = (pageNumber) => {
    dispatch(fetchExpenses(pageNumber));
    updateActivePage(pageNumber);
    updateSerialNo((pageNumber - 1) * 10 + 1);
  };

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
            <table style={{ width: "100%" }}>
              <thead>
                <tr>
                  <th>Sr.No.</th>
                  <th>Invoice Number</th>
                  <th>Vendor Name</th>
                  <th>Project Name</th>
                  <th>Amount</th>
                  <th>Date Raised</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(expenseData?.data?.list) &&
                expenseData.data.list.length > 0 ? (
                  expenseData.data.list.map((expense, index) => (
                    <tr key={expense._id}>
                      <td>{(activePage - 1) * 10 + index + 1}</td>
                      <td>{expense?.invoiceId}</td>
                      <td>{expense?.vendorData?.[0].vendorName}</td>
                      <td>{expense?.projectData?.projectName}</td>
                      <td>
                        {expense.currency} {expense.totalAmount}
                      </td>
                      <td>{expense.invoiceDate}</td>
                      <td>{expense.invoiceStatus}</td>
                      <td>
                        {/* <a href="expenses-management-details.html">View</a> */}
                        <Link
                          to="/expense/expenses-details"
                          state={expense}
                          className="Blue"
                        >
                          <i className="fa fa-eye" />
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" style={{ textAlign: "center" }}>
                      No Expenses available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="PaginationBox">
            <div className="PaginationRight">
              <ul>
                {expenseData?.data?.total > 0 && (
                  <Pagination
                    activePage={activePage}
                    itemsCountPerPage={10}
                    totalItemsCount={expenseData?.data?.total}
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

export default Expense;
