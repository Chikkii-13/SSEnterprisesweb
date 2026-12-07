
import React, { useEffect, useMemo, useState } from "react";
import * as XLSX from "xlsx-js-style";
import "./PODManagement.css";

const STORAGE_KEY = "ssPODs";

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const emptyForm = {
  srno: "",
  date: today(),
  podNumber: "",
  Destination: "",
  weight: "",
  amount: "",
  remarks: ""
};

function getSavedPODs() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// SORT BY ACTUAL DATE, THEN SERIAL NUMBER
const sortPODsByDate = (records) => {
  return [...records].sort((a, b) => {
    const dateA = String(a.date || "");
    const dateB = String(b.date || "");

    const dateComparison = dateA.localeCompare(dateB);

    if (dateComparison !== 0) {
      return dateComparison;
    }

    return String(a.srno || "").localeCompare(
      String(b.srno || ""),
      undefined,
      { numeric: true }
    );
  });
};

function PODManagement() {
  const [pods, setPods] = useState(getSavedPODs);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const [selectedDate, setSelectedDate] = useState(today());
  const [selectedMonth, setSelectedMonth] = useState(today().slice(0, 7));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pods));
    window.dispatchEvent(new Event("ssDataUpdated"));
  }, [pods]);

  const updateField = (e) => {
    const { name, value } = e.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));

    setMessage("");
  };

  const resetForm = () => {
    setForm({
      ...emptyForm,
      date: today()
    });

    setEditingId(null);
    setMessage("");
  };

  // SAVE RECORD
  const savePOD = (e) => {
    e.preventDefault();

    if (
      !form.srno.trim() ||
      !form.date ||
      !form.Destination.trim()
    ) {
      setMessage("Please enter Sr. No., Date and Destination.");
      return;
    }

    const duplicateSrNo = pods.some(
      pod =>
        String(pod.srno).trim().toLowerCase() ===
          form.srno.trim().toLowerCase() &&
        pod.id !== editingId
    );

    if (duplicateSrNo) {
      setMessage("This Sr. No. already exists.");
      return;
    }

    if (editingId) {
      setPods(previous =>
        previous.map(pod =>
          pod.id === editingId
            ? { ...form, id: editingId }
            : pod
        )
      );

      setMessage("POD record updated successfully.");
    } else {
      const newPOD = {
        ...form,
        id: `POD${Date.now()}`,
        createdAt: new Date().toISOString()
      };

      setPods(previous => [...previous, newPOD]);
      setMessage("POD record saved successfully.");
    }

    setForm({
      ...emptyForm,
      date: today()
    });

    setEditingId(null);
  };

  // EDIT RECORD
  const editPOD = (pod) => {
    setForm({
      srno: pod.srno || "",
      date: pod.date || today(),
      podNumber: pod.podNumber || "",
      Destination: pod.Destination || "",
      weight: pod.weight || "",
      amount: pod.amount || "",
      remarks: pod.remarks || ""
    });

    setEditingId(pod.id);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // DELETE RECORD
  const deletePOD = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (!confirmed) return;

    setPods(previous =>
      previous.filter(pod => pod.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }

    setMessage("Record deleted successfully.");
  };

  // SEARCH RECORDS
  const filteredPods = useMemo(() => {
    const term = search.trim().toLowerCase();

    const result = pods.filter(pod =>
      [
        pod.srno,
        pod.date,
        pod.podNumber,
        pod.Destination,
        pod.weight,
        pod.amount,
        pod.remarks
      ].some(value =>
        String(value || "").toLowerCase().includes(term)
      )
    );

    return sortPODsByDate(result);
  }, [pods, search]);

  // DAILY RECORDS
  const dailyPods = useMemo(
    () => sortPODsByDate(
      pods.filter(pod => pod.date === selectedDate)
    ),
    [pods, selectedDate]
  );

  // MONTHLY RECORDS
  const monthlyPods = useMemo(
    () => sortPODsByDate(
      pods.filter(pod => pod.date?.slice(0, 7) === selectedMonth)
    ),
    [pods, selectedMonth]
  );

  const dailyAmount = dailyPods.reduce(
    (sum, pod) => sum + Number(pod.amount || 0),
    0
  );

  const monthlyAmount = monthlyPods.reduce(
    (sum, pod) => sum + Number(pod.amount || 0),
    0
  );

  // EXCEL STYLING
  const styleWorksheet = (worksheet, rowCount) => {
    const totalRows = rowCount + 1;
    const totalCols = 7;

    for (let row = 0; row < totalRows; row++) {
      for (let col = 0; col < totalCols; col++) {
        const address = XLSX.utils.encode_cell({
          r: row,
          c: col
        });

        const cell = worksheet[address];

        if (!cell) continue;

        const isHeader = row === 0;

        cell.s = {
          font: {
            name: "Arial",
            sz: isHeader ? 12 : 10,
            bold: isHeader,
            color: {
              rgb: isHeader ? "FFFFFF" : "35251B"
            }
          },

          fill: {
            patternType: "solid",
            fgColor: {
              rgb: isHeader
                ? "38251A"
                : row % 2 === 0
                ? "F5EEE5"
                : "FFFFFF"
            }
          },

          alignment: {
            horizontal: col === 5 ? "right" : "left",
            vertical: "center",
            wrapText: true
          },

          border: {
            top: {
              style: "thin",
              color: { rgb: "BDA58D" }
            },
            bottom: {
              style: "thin",
              color: { rgb: "BDA58D" }
            },
            left: {
              style: "thin",
              color: { rgb: "BDA58D" }
            },
            right: {
              style: "thin",
              color: { rgb: "BDA58D" }
            }
          }
        };

        if (col === 5 && row > 0) {
          cell.z = '"₹"#,##0.00';
        }
      }
    }

    worksheet["!cols"] = [
      { wch: 12 },
      { wch: 16 },
      { wch: 20 },
      { wch: 26 },
      { wch: 15 },
      { wch: 17 },
      { wch: 35 }
    ];

    worksheet["!rows"] = [
      { hpt: 30 },
      ...Array.from({ length: rowCount }, () => ({ hpt: 24 }))
    ];

    worksheet["!autofilter"] = {
      ref: XLSX.utils.encode_range({
        s: { r: 0, c: 0 },
        e: { r: totalRows - 1, c: totalCols - 1 }
      })
    };

    worksheet["!freeze"] = {
      xSplit: 0,
      ySplit: 1,
      topLeftCell: "A2",
      activePane: "bottomLeft",
      state: "frozen"
    };
  };

  // GENERATE EXCEL
  const exportExcel = (records, fileName) => {
    if (records.length === 0) {
      alert("No records found for the selected period.");
      return;
    }

    // ALWAYS SORT BEFORE EXCEL GENERATION
    const sortedRecords = sortPODsByDate(records);

    const rows = sortedRecords.map(pod => ({
      "Sr. No.": pod.srno || "",
      "Date": pod.date || "",
      "POD Number": pod.podNumber || "",
      "Destination": pod.Destination || "",
      "Weight": pod.weight || "",
      "Amount (₹)": Number(pod.amount || 0),
      "Remarks": pod.remarks || ""
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);

    styleWorksheet(worksheet, rows.length);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "POD Register"
    );

    XLSX.writeFile(workbook, `${fileName}.xlsx`);
  };

  // DAILY EXCEL
  const exportDaily = () => {
    exportExcel(
      dailyPods,
      `SS_Enterprises_Daily_POD_${selectedDate}`
    );
  };

  // MONTHLY EXCEL
  const exportMonthly = () => {
    exportExcel(
      monthlyPods,
      `SS_Enterprises_Monthly_POD_${selectedMonth}`
    );
  };

  return (
    <div className="pod-management">

      {/* HEADER */}
      <div className="pod-page-header">
        <div>
          <span className="pod-eyebrow">
            SS ENTERPRISES / RECORD MANAGEMENT
          </span>

          <h1>POD Register</h1>

          <p>
            Maintain your daily parcel records and generate Excel reports.
          </p>
        </div>

        <div className="pod-total-chip">
          <span>▣</span>
          <div>
            <strong>{pods.length}</strong>
            <small>Total Records</small>
          </div>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="pod-summary-grid">

        <div className="pod-summary-card">
          <span className="pod-summary-icon">▤</span>
          <div>
            <small>Total Records</small>
            <h2>{pods.length}</h2>
          </div>
        </div>

        <div className="pod-summary-card">
          <span className="pod-summary-icon daily">◷</span>
          <div>
            <small>Today's Records</small>
            <h2>
              {pods.filter(pod => pod.date === today()).length}
            </h2>
          </div>
        </div>

        <div className="pod-summary-card">
          <span className="pod-summary-icon monthly">▦</span>
          <div>
            <small>This Month</small>
            <h2>{monthlyPods.length}</h2>
          </div>
        </div>

      </div>

      {/* ADD RECORD */}
      <section className="pod-panel">

        <div className="pod-panel-heading">
          <div>
            <span className="pod-section-label">
              {editingId ? "UPDATE RECORD" : "NEW ENTRY"}
            </span>

            <h2>
              {editingId ? "Edit POD Details" : "Add New POD Record"}
            </h2>

            <p>Enter the details from your manual POD register.</p>
          </div>

          {editingId && (
            <button
              type="button"
              className="pod-cancel-btn"
              onClick={resetForm}
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={savePOD}>
          <div className="pod-form-grid">

            <label>
              Sr. No. *
              <input
                type="text"
                name="srno"
                value={form.srno}
                onChange={updateField}
                placeholder="Enter serial number"
                required
              />
            </label>

            <label>
              Date *
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={updateField}
                required
              />
            </label>

            <label>
              POD Number
              <input
                type="text"
                name="podNumber"
                value={form.podNumber}
                onChange={updateField}
                placeholder="Enter POD number"
              />
            </label>

            <label>
              Destination *
              <input
                type="text"
                name="Destination"
                value={form.Destination}
                onChange={updateField}
                placeholder="Enter destination"
                required
              />
            </label>

            <label>
              Weight
              <input
                type="text"
                name="weight"
                value={form.weight}
                onChange={updateField}
                placeholder="e.g. 2 KG / 500 GM"
              />
            </label>

            <label>
              Amount (₹)
              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={updateField}
                placeholder="Enter amount"
                min="0"
                step="0.01"
              />
            </label>

            <label className="pod-full-field">
              Remarks
              <textarea
                name="remarks"
                value={form.remarks}
                onChange={updateField}
                placeholder="Enter remarks (optional)"
                rows="3"
              />
            </label>

          </div>

          {message && (
            <div className="pod-message" role="status">
              {message}
            </div>
          )}

          <div className="pod-form-actions">
            <button
              type="button"
              className="pod-reset-btn"
              onClick={resetForm}
            >
              Clear Form
            </button>

            <button type="submit" className="pod-save-btn">
              {editingId ? "Update Record" : "+ Save Record"}
            </button>
          </div>
        </form>
      </section>

      {/* EXCEL GENERATOR */}
      <section className="pod-panel excel-panel">

        <div className="pod-panel-heading">
          <div>
            <span className="pod-section-label">EXCEL GENERATOR</span>
            <h2>Generate Excel Reports</h2>
            <p>
              Download daily or monthly POD reports in date order.
            </p>
          </div>

          <div className="excel-symbol">XLS</div>
        </div>

        <div className="excel-export-grid">

          <div className="excel-export-card">
            <span className="excel-card-label">DAILY REPORT</span>
            <h3>Daily POD Excel</h3>
            <p>Download records for your selected date.</p>

            <label>
              Select Date
              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
              />
            </label>

            <div className="excel-card-bottom">
              <span>
                {dailyPods.length} records · ₹
                {dailyAmount.toLocaleString("en-IN")}
              </span>

              <button type="button" onClick={exportDaily}>
                ↓ Download Daily Excel
              </button>
            </div>
          </div>

          <div className="excel-export-card">
            <span className="excel-card-label">MONTHLY REPORT</span>
            <h3>Monthly POD Excel</h3>
            <p>Download all records for your selected month.</p>

            <label>
              Select Month
              <input
                type="month"
                value={selectedMonth}
                onChange={e => setSelectedMonth(e.target.value)}
              />
            </label>

            <div className="excel-card-bottom">
              <span>
                {monthlyPods.length} records · ₹
                {monthlyAmount.toLocaleString("en-IN")}
              </span>

              <button type="button" onClick={exportMonthly}>
                ↓ Download Monthly Excel
              </button>
            </div>
          </div>

        </div>

        <div className="excel-note">
          ✓ Excel includes date-sorted records, dark headers, white bold
          text, borders and alternating row colours.
        </div>

      </section>

      {/* ALL RECORDS */}
      <section className="pod-panel">

        <div className="pod-panel-heading">
          <div>
            <span className="pod-section-label">RECORD ARCHIVE</span>
            <h2>All POD Records</h2>
            <p>View, search, edit and delete your records.</p>
          </div>

          <span className="pod-record-count">
            {filteredPods.length} RECORDS
          </span>
        </div>

        <div className="pod-search">
          <span>⌕</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search serial number, POD number or destination..."
          />
        </div>

        <div className="pod-table-wrap">
          <table className="pod-table">
            <thead>
              <tr>
                <th>SR. NO.</th>
                <th>DATE</th>
                <th>POD NUMBER</th>
                <th>DESTINATION</th>
                <th>WEIGHT</th>
                <th>AMOUNT</th>
                <th>REMARKS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredPods.length > 0 ? (
                filteredPods.map(pod => (
                  <tr key={pod.id}>
                    <td className="pod-awb">{pod.srno}</td>
                    <td>{pod.date}</td>
                    <td>{pod.podNumber || "—"}</td>
                    <td>{pod.Destination}</td>
                    <td>{pod.weight || "—"}</td>
                    <td>
                      ₹{Number(pod.amount || 0).toLocaleString("en-IN")}
                    </td>
                    <td>{pod.remarks || "—"}</td>
                    <td>
                      <div className="pod-row-actions">
                        <button
                          type="button"
                          className="pod-edit-btn"
                          onClick={() => editPOD(pod)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="pod-delete-btn"
                          onClick={() => deletePOD(pod.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="pod-empty">
                    No records found. Add your first record above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pod-register-footer">
          <span>SS ENTERPRISES · POD REGISTER</span>
          <span>{pods.length} TOTAL ENTRIES</span>
        </div>

      </section>

    </div>
  );
}

export default PODManagement;
