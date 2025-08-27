import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { updateNavName } from "../../reduxToolkit/Slices/navbarSlice";
import { useLoaderData, useLocation } from "react-router-dom";
import { updateStatus } from "../../reduxToolkit/Slices/revenue";
import { Link } from "react-router-dom";
  import jsPDF from "jspdf";
  import autoTable from "jspdf-autotable"; // for tables

const ViewRevenue = () => {
  const { state } = useLocation();
  console.log("vs", state);
  const [invoiceStatus, setInvoiceStatus] = useState("");

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(updateNavName("Revenue Management"));
  }, []);

  const handleUpdateStatus = (e) => {
    const selectedStatus = e.target.value;
    setInvoiceStatus(selectedStatus);

    if (["paid", "pending", "recorrect"].includes(selectedStatus)) {
      const payload = {
        id: state._id,
        invoicestatus: selectedStatus,
      };
      dispatch(updateStatus(payload));
    }
  };

const generateInvoicePDF = (data) => {
  const {
    autoInvoiceNo,
    generatedDate,
    dueDate,
    noOfDays,
    country,
    entity,
    clientData,
    projectData,
    projectParticulars,
    amountInWords,
    currency,
    tax,
    taxPercentage,
    totalAamount,
    taxAmount,
    invoiceTemplates,
  } = data;

  const doc = new jsPDF("p", "mm", "a4");

  // === HEADER BAR ===
  doc.setFillColor(101, 45, 191);
  doc.rect(0, 0, 210, 25, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(`${invoiceTemplates?.[0]?.title || "-"}`, 105, 15, { align: "center" });

  // === LOGO ===
  if (entity?.[0]?.entityLogo) {
    try {
      doc.addImage(entity[0].entityLogo, "PNG", 90, 30, 30, 20);
    } catch (e) {
      console.warn("Logo issue:", e);
    }
  }

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);

  // === Invoice Information (left box) ===
  doc.setDrawColor(200);
  doc.rect(15, 55, 90, 45);
  doc.setFont("helvetica", "bold");
  doc.text("Invoice Information", 18, 62);
  doc.setFont("helvetica", "normal");
  doc.text(`Invoice No.: ${autoInvoiceNo}`, 18, 70);
  doc.text(`Invoice Date: ${new Date(generatedDate).toLocaleDateString("en-GB")}`, 18, 76);
  doc.text(`Terms of Payment: ${noOfDays} Days`, 18, 82);
  doc.text(`Due Date: ${new Date(dueDate).toLocaleDateString("en-GB")}`, 18, 88);
  doc.text(`Country: ${country}`, 18, 94);

  // === Tax Info (right box) ===
  doc.rect(120, 55, 75, 45);

// Tax Type
doc.setFont("helvetica", "bold");
doc.text("Tax Type:", 123, 70);
doc.setFont("helvetica", "normal");
// Better: keep 135 instead of 150
doc.text(`${tax.toUpperCase()}`, 140, 70);

// Tax Rate
doc.setFont("helvetica", "bold");
doc.text("Tax Rate (%):", 123, 80);
doc.setFont("helvetica", "normal");
doc.text(`${taxPercentage}`, 145, 80); // move closer

// Currency
doc.setFont("helvetica", "bold");
doc.text("Currency:", 123, 90);
doc.setFont("helvetica", "normal");
doc.text(`${currency}`, 140, 90); // move closer


  // === Entity Details (left) ===
  const entityInfo = entity?.[0] || {};
  doc.setFont("helvetica", "bold");
  doc.text("Entity Details", 15, 115);
  doc.setFont("helvetica", "normal");
  doc.text(entityInfo.entityName || "", 15, 122);
  doc.text(invoiceTemplates?.[0]?.invoiceNo || "", 15, 128);
  doc.text(entityInfo.address2 || "", 15, 134);
  doc.text(entityInfo.country || "", 15, 140);
  doc.text(entityInfo.email || "", 15, 146);

  // === Buyer Details (right) ===
  const client = clientData?.[0] || {};
  doc.setFont("helvetica", "bold");
  doc.text("Buyer Details", 120, 115);
  doc.setFont("helvetica", "normal");
  doc.text(`Client Name: ${client.clientName}`, 120, 122);
  doc.text(`Billing Name: ${client.billToName}`, 120, 128);
  doc.text(`Billing Address: ${client.billingAddress}`, 120, 134);
  doc.text(`Billing Country: ${client.billingCountry}`, 120, 140);
  doc.text(`Billing Email: ${client.billingEmail}`, 120, 146);
  doc.text(`Billing Phone: ${client.billingPhone}`, 120, 152);

  // === Invoice & Project (left aligned) ===
  doc.setFont("helvetica", "bold");
  doc.text(`Invoice: ${invoiceTemplates?.[0]?.invoiceNo || ""}`, 15, 162);
  doc.text(`Project: ${projectData?.projectName}`, 15, 168);

  // === Table for Particulars ===
  const tableData = projectParticulars.map((row, i) => [
    i + 1,
    row.name,
    row.amount,
  ]);

  autoTable(doc, {
    startY: 175,
    head: [["S. no.", "Particulars", "Amount"]],
    body: [...tableData, ["", "Amount in Words", amountInWords]],
    theme: "grid",
    headStyles: { fillColor: [0, 0, 0] },
  });

  let finalY = doc.lastAutoTable.finalY;

  // === Bank Details (left bottom) ===
  const bank = invoiceTemplates?.[0]?.bankDetails || {};
  doc.setFont("helvetica", "bold");
  doc.text("Company’s Bank Details:", 15, finalY + 10);
  doc.setFont("helvetica", "normal");
  doc.text(`Bank Name: ${bank.bankName || "-"}`, 15, finalY + 16);
  doc.text(`IBAN: ${invoiceTemplates?.[0]?.iban || "-"}`, 15, finalY + 22);
  doc.text(`BIC: ${invoiceTemplates?.[0]?.bic || "-"}`, 15, finalY + 28);
  doc.text(`Account Number: ${bank.accountNumber || "-"}`, 15, finalY + 34);

  // === Totals (right bottom) ===
  doc.setFont("helvetica", "bold");
  doc.text("Total Amount:", 120, finalY + 16);
  doc.setFont("helvetica", "normal");
  doc.text(`${currency} ${totalAamount.toFixed(2)}`, 190, finalY + 16, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.text(`Tax (${taxPercentage}%):`, 120, finalY + 22);
  doc.setFont("helvetica", "normal");
  doc.text(`${currency} ${taxAmount.toFixed(2)}`, 190, finalY + 22, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.text("Amount:", 120, finalY + 30);
  doc.setFontSize(12);
  doc.text(`${currency} ${(totalAamount + taxAmount).toFixed(0)}`, 190, finalY + 30, { align: "right" });

  // === Terms and Conditions ===
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("Terms and Conditions", 15, finalY + 50);
  doc.setFont("helvetica", "normal");
  doc.text(invoiceTemplates?.[0]?.termsConditions || "-", 15, finalY + 56, { maxWidth: 180 });

  // === Declaration ===
  doc.setFont("helvetica", "bold");
  doc.text("Declaration", 15, finalY + 72);
  doc.setFont("helvetica", "normal");
  doc.text(invoiceTemplates?.[0]?.declaration || "-", 15, finalY + 78, { maxWidth: 180 });

  // === Save PDF ===
  doc.save(`Invoice-${autoInvoiceNo}.pdf`);
};

  return (
    <>
      <div className="WrapperBox">
        <div className="backarrow2"></div>
        <div className="Small-WrapperS">
          <div className="InformationBox" style={{ backgroundColor: "white" }}>
            <div className="TitleBox">
              <h4 className="Title">Invoice details below:</h4>
              <div className="TitleBox">
                {/* <h4 class="Title"></h4>   */}
                <Link to="/revenue">
                  <i className="fa fa-long-arrow-left" aria-hidden="true" />{" "}
                  Back
                </Link>
              </div>
            </div>
            <div
              className="Informations"
              style={{ backgroundColor: "#efefef" }}
            >
              <div className="ProfileInfo">
                <article>
                  <aside>
                    <p>
                      <strong>Invoice Number</strong>
                      <span>{state?.autoInvoiceNo}</span>
                    </p>
                    <p>
                      <strong>Client Name</strong>
                      <span>{state?.clientData?.[0].clientName}</span>
                    </p>
                    <p>
                      <strong>Project Name</strong>
                      <span>{state?.projectData?.projectName}</span>
                    </p>
                  </aside>
                  <aside>
                    <p>
                      <strong>Amount</strong>
                      <span>
                        {state?.currency}{" "}
                        {state?.currency === "INR"
                          ? Number(state?.totalAamount).toLocaleString(
                              "en-IN",
                              {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              }
                            )
                          : Number(state?.totalAamount).toFixed(2)}
                      </span>
                    </p>

                    <p>
                      <strong>Status</strong>
                      <span>{state?.invoiceStatus}</span>
                    </p>
                    <p>
                      <strong>Date Raised</strong>
                      <span>{state?.generatedDate?.split("T")[0]}</span>
                    </p>
                  </aside>
                </article>
              </div>
            </div>
          </div>
          <a
            className="Button"
            style={{ cursor: "pointer", marginRight: "1%" }}
            onClick={() => generateInvoicePDF(state)}
          >
            Download Invoice PDF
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
            <option value="recorrect">Recorrect</option>
          </select>
        </div>
      </div>
    </>
  );
};

export default ViewRevenue;
