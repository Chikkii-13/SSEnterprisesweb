
import React, { useEffect, useMemo, useState } from "react";
import "./AdminDashboard.css";
import Footer from "../components/Footer";

function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [pods, setPods] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem("ssBookings") || "[]");
    const savedPods = JSON.parse(localStorage.getItem("ssPODs") || "[]");

    setBookings(savedBookings);
    setPods(savedPods);
  }, []);

  const totalBookings = bookings.length;

  const delivered = bookings.filter(
    (booking) => booking.status?.toLowerCase() === "delivered"
  ).length;

  const inTransit = bookings.filter(
    (booking) => booking.status?.toLowerCase().includes("transit")
  ).length;

  const totalPODs = pods.length;

  const filteredPods = useMemo(() => {
    return pods.filter((pod) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (pod.awb || "").toLowerCase().includes(searchText) ||
        (pod.receiverName || pod.receiver || "").toLowerCase().includes(searchText) ||
        (pod.company || "").toLowerCase().includes(searchText);

      const podDate = pod.date || pod.bookingDate || "";
      const matchesMonth = podDate.slice(0, 7) === selectedMonth;

      return matchesSearch && matchesMonth;
    });
  }, [pods, search, selectedMonth]);

  const exportPODs = () => {
    const headings = [
      "AWB Number",
      "Sender",
      "Receiver",
      "Company",
      "Date",
      "Weight",
      "Amount",
      "Status"
    ];

    const rows = filteredPods.map((pod) => [
      pod.awb || "",
      pod.senderName || "",
      pod.receiverName || pod.receiver || "",
      pod.company || "",
      pod.date || pod.bookingDate || "",
      pod.weight || "",
      pod.amount || pod.price || "",
      pod.status || ""
    ]);

    const csvContent = [headings, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `SS_Enterprises_POD_${selectedMonth}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-page">

      {/* HEADER */}
      <div className="admin-header">
        <div>
          <span className="admin-eyebrow">OWNER CONTROL PANEL</span>
          <h1>Admin Dashboard</h1>
          <p>Manage your courier operations from one place.</p>
        </div>

        <div className="admin-date">
          <span>BUSINESS OVERVIEW</span>
          <strong>{new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
          })}</strong>
        </div>
      </div>

      {/* WELCOME BANNER */}
      <section className="admin-welcome">
        <div>
          <span>SS ENTERPRISES • SHRAVAANI EXPRESS SERVICES</span>
          <h2>Welcome Back, Admin.</h2>
          <p>Your business at a glance. Keep every shipment moving.</p>
        </div>

        <div className="admin-welcome-mark">SS</div>
      </section>

      {/* STATISTICS */}
      <section className="admin-stats">

        <div className="admin-stat-card">
          <div className="admin-stat-icon">▤</div>
          <span>Total Bookings</span>
          <h2>{totalBookings}</h2>
          <small>All customer shipments</small>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon transit">↗</div>
          <span>In Transit</span>
          <h2>{inTransit}</h2>
          <small>Shipments on the way</small>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon delivered">✓</div>
          <span>Delivered</span>
          <h2>{delivered}</h2>
          <small>Successfully delivered</small>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon pod">▣</div>
          <span>Total POD Records</span>
          <h2>{totalPODs}</h2>
          <small>Proof of delivery entries</small>
        </div>

      </section>

      {/* BOOKINGS TABLE */}
      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <span className="admin-section-label">CUSTOMER ACTIVITY</span>
            <h2>Recent Bookings</h2>
            <p>Latest parcel bookings received from customers.</p>
          </div>

          <span className="admin-count">{totalBookings} BOOKINGS</span>
        </div>

        {bookings.length > 0 ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>REFERENCE</th>
                  <th>RECEIVER</th>
                  <th>DESTINATION</th>
                  <th>DATE</th>
                  <th>WEIGHT</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {bookings.slice(0, 8).map((booking, index) => (
                  <tr key={booking.id || index}>
                    <td className="admin-awb">
                      {booking.awb || booking.id}
                    </td>
                    <td>{booking.receiverName || "—"}</td>
                    <td>{booking.destinationCity || booking.destination || "—"}</td>
                    <td>
                      {booking.bookingDate
                        ? new Date(booking.bookingDate).toLocaleDateString("en-IN")
                        : "—"}
                    </td>
                    <td>{booking.weight || "—"}</td>
                    <td>
                      <span className="admin-status">
                        {booking.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="admin-empty">
            <span>▤</span>
            <h3>No bookings available</h3>
            <p>Customer bookings will appear here when they are submitted.</p>
          </div>
        )}
      </section>

      {/* POD MANAGEMENT */}
      <section className="admin-panel pod-panel">

        <div className="admin-panel-heading pod-heading">
          <div>
            <span className="admin-section-label">DELIVERY MANAGEMENT</span>
            <h2>Proof of Delivery Records</h2>
            <p>Search, review and export your monthly POD records.</p>
          </div>

          <button className="admin-export-btn" onClick={exportPODs}>
            ↓ Export Monthly CSV
          </button>
        </div>

        <div className="pod-toolbar">
          <input
            type="text"
            placeholder="Search AWB, receiver or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          />
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>AWB NUMBER</th>
                <th>RECEIVER</th>
                <th>COMPANY</th>
                <th>DATE</th>
                <th>WEIGHT</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredPods.length > 0 ? (
                filteredPods.map((pod, index) => (
                  <tr key={pod.id || index}>
                    <td className="admin-awb">{pod.awb || "—"}</td>
                    <td>{pod.receiverName || pod.receiver || "—"}</td>
                    <td>{pod.company || "—"}</td>
                    <td>{pod.date || pod.bookingDate || "—"}</td>
                    <td>{pod.weight || "—"}</td>
                    <td>{pod.amount || pod.price || "—"}</td>
                    <td>
                      <span className="admin-status">
                        {pod.status || "Recorded"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="pod-no-records">
                    No POD records found for this month.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pod-footer-note">
          Showing {filteredPods.length} POD records for {selectedMonth}.
        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default AdminDashboard;
