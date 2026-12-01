import { useMemo, useState } from "react";
import {
  CalendarDays,
  Download,
  TrendingUp,
  Wallet,
  BedDouble,
  ClipboardList,
  CreditCard,
  Sparkles,
  Filter,
  FileSpreadsheet,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import Sidebar from "../components/Sidebar";
import "../css/Reports.css";

const demoPayments = [
  {
    id: "PAY-1001",
    guest: "Michael Johnson",
    amount: 180000,
    date: "2026-11-30",
    method: "Bank Transfer",
  },
  {
    id: "PAY-1002",
    guest: "Sarah Williams",
    amount: 80000,
    date: "2026-11-29",
    method: "POS",
  },
  {
    id: "PAY-1003",
    guest: "David Anderson",
    amount: 50000,
    date: "2026-11-29",
    method: "Cash",
  },
  {
    id: "PAY-1004",
    guest: "Grace Thompson",
    amount: 360000,
    date: "2026-11-28",
    method: "Bank Transfer",
  },
  {
    id: "PAY-1005",
    guest: "Daniel Smith",
    amount: 100000,
    date: "2026-11-27",
    method: "Cash",
  },
  {
    id: "PAY-1006",
    guest: "Sarah Williams",
    amount: 50000,
    date: "2026-11-26",
    method: "POS",
  },
  {
    id: "PAY-1007",
    guest: "Michael Johnson",
    amount: 90000,
    date: "2026-11-25",
    method: "Bank Transfer",
  },
  {
    id: "PAY-1008",
    guest: "Daniel Smith",
    amount: 75000,
    date: "2026-11-24",
    method: "Cash",
  },
  {
    id: "PAY-1009",
    guest: "Grace Thompson",
    amount: 120000,
    date: "2026-11-20",
    method: "POS",
  },
  {
    id: "PAY-1010",
    guest: "David Anderson",
    amount: 65000,
    date: "2026-11-15",
    method: "Cash",
  },
];

const demoReservations = [
  { id: "BK-001", date: "2026-11-30", status: "Checked-in" },
  { id: "BK-002", date: "2026-11-29", status: "Confirmed" },
  { id: "BK-003", date: "2026-11-29", status: "Checked-out" },
  { id: "BK-004", date: "2026-11-28", status: "Pending" },
  { id: "BK-005", date: "2026-11-27", status: "Checked-in" },
  { id: "BK-006", date: "2026-11-26", status: "Confirmed" },
  { id: "BK-007", date: "2026-11-25", status: "Cancelled" },
  { id: "BK-008", date: "2026-11-20", status: "Checked-out" },
  { id: "BK-009", date: "2026-11-15", status: "Confirmed" },
];

const roomData = [
  { name: "Occupied", value: 24 },
  { name: "Available", value: 18 },
  { name: "Reserved", value: 6 },
];

const housekeepingData = [
  { name: "Clean", value: 3 },
  { name: "Dirty", value: 2 },
  { name: "In Progress", value: 2 },
  { name: "Inspected", value: 1 },
];

const COLORS = ["#536b3d", "#a4a494", "#d5a45e", "#6489a5"];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const getLocalDate = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const subtractDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return getLocalDate(date);
};

const Reports = () => {
  const [period, setPeriod] = useState("7");
  const [startDate, setStartDate] = useState(subtractDays(6));
  const [endDate, setEndDate] = useState(getLocalDate());

  const filteredPayments = useMemo(
    () =>
      demoPayments.filter(
        (payment) => payment.date >= startDate && payment.date <= endDate,
      ),
    [startDate, endDate],
  );

  const filteredReservations = useMemo(
    () =>
      demoReservations.filter(
        (reservation) =>
          reservation.date >= startDate && reservation.date <= endDate,
      ),
    [startDate, endDate],
  );

  const revenue = filteredPayments.reduce(
    (sum, payment) => sum + payment.amount,
    0,
  );

  const reservationCounts = {
    total: filteredReservations.length,
    confirmed: filteredReservations.filter(
      (item) => item.status === "Confirmed",
    ).length,
    pending: filteredReservations.filter((item) => item.status === "Pending")
      .length,
    checkedIn: filteredReservations.filter(
      (item) => item.status === "Checked-in",
    ).length,
    checkedOut: filteredReservations.filter(
      (item) => item.status === "Checked-out",
    ).length,
    cancelled: filteredReservations.filter(
      (item) => item.status === "Cancelled",
    ).length,
  };

  const revenueChartData = useMemo(() => {
    const dailyTotals = {};

    filteredPayments.forEach((payment) => {
      dailyTotals[payment.date] =
        (dailyTotals[payment.date] || 0) + payment.amount;
    });

    return Object.entries(dailyTotals)
      .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
      .map(([date, amount]) => ({
        date: new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
        }),
        amount,
      }));
  }, [filteredPayments]);

  const paymentMethods = useMemo(() => {
    const methods = {};

    filteredPayments.forEach((payment) => {
      methods[payment.method] = (methods[payment.method] || 0) + payment.amount;
    });

    return Object.entries(methods).map(([name, amount]) => ({
      name,
      amount,
    }));
  }, [filteredPayments]);

  const occupancyRate = ((24 / 48) * 100).toFixed(1);
  const outstandingBalance = 310000;

  const handlePeriodChange = (value) => {
    setPeriod(value);

    const today = getLocalDate();

    if (value === "today") {
      setStartDate(today);
      setEndDate(today);
    } else if (value === "7") {
      setStartDate(subtractDays(6));
      setEndDate(today);
    } else if (value === "30") {
      setStartDate(subtractDays(29));
      setEndDate(today);
    } else if (value === "all") {
      setStartDate("2026-01-01");
      setEndDate(today);
    }
  };

  const exportCSV = () => {
    const rows = [
      ["FUNSHO HOTEL - MANAGEMENT REPORT"],
      ["Reporting period", startDate, "to", endDate],
      [],
      ["SUMMARY"],
      ["Total revenue", revenue],
      ["Outstanding balance", outstandingBalance],
      ["Occupancy rate", `${occupancyRate}%`],
      ["Total reservations", reservationCounts.total],
      [],
      ["PAYMENT TRANSACTIONS"],
      ["Payment ID", "Guest", "Date", "Method", "Amount"],
      ...filteredPayments.map((payment) => [
        payment.id,
        payment.guest,
        payment.date,
        payment.method,
        payment.amount,
      ]),
      [],
      ["RESERVATION SUMMARY"],
      ["Status", "Count"],
      ["Confirmed", reservationCounts.confirmed],
      ["Pending", reservationCounts.pending],
      ["Checked-in", reservationCounts.checkedIn],
      ["Checked-out", reservationCounts.checkedOut],
      ["Cancelled", reservationCounts.cancelled],
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `funsho-hotel-report-${startDate}-to-${endDate}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main reports-page">
        <div className="reports-header">
          <div>
            <span className="reports-breadcrumb">Management / Reports</span>
            <h1>Reports & Analytics</h1>
            <p>Monitor hotel performance and review business activity.</p>
          </div>

          <button className="reports-export-btn" onClick={exportCSV}>
            <Download size={17} />
            Export CSV
          </button>
        </div>

        <section className="reports-filter-panel">
          <div className="reports-filter-title">
            <CalendarDays size={18} />
            <span>Reporting Period</span>
          </div>

          <div className="reports-period-options">
            {[
              { label: "Today", value: "today" },
              { label: "Last 7 Days", value: "7" },
              { label: "Last 30 Days", value: "30" },
              { label: "All Time", value: "all" },
            ].map((option) => (
              <button
                key={option.value}
                className={period === option.value ? "active" : ""}
                onClick={() => handlePeriodChange(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="reports-custom-dates">
            <label>
              From
              <input
                type="date"
                value={startDate}
                max={endDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setPeriod("custom");
                }}
              />
            </label>

            <label>
              To
              <input
                type="date"
                value={endDate}
                min={startDate}
                max={getLocalDate()}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setPeriod("custom");
                }}
              />
            </label>
          </div>
        </section>

        <section className="reports-summary-grid">
          <div className="reports-summary-card">
            <div className="reports-summary-icon revenue">
              <Wallet size={21} />
            </div>
            <div>
              <span>Total Revenue</span>
              <h2>{formatCurrency(revenue)}</h2>
              <small>Recorded payments in period</small>
            </div>
          </div>

          <div className="reports-summary-card">
            <div className="reports-summary-icon occupancy">
              <BedDouble size={21} />
            </div>
            <div>
              <span>Occupancy Rate</span>
              <h2>{occupancyRate}%</h2>
              <small>24 of 48 rooms occupied</small>
            </div>
          </div>

          <div className="reports-summary-card">
            <div className="reports-summary-icon reservations">
              <ClipboardList size={21} />
            </div>
            <div>
              <span>Reservations</span>
              <h2>{reservationCounts.total}</h2>
              <small>Bookings in selected period</small>
            </div>
          </div>

          <div className="reports-summary-card">
            <div className="reports-summary-icon outstanding">
              <TrendingUp size={21} />
            </div>
            <div>
              <span>Outstanding Balance</span>
              <h2>{formatCurrency(outstandingBalance)}</h2>
              <small>Demo account balance</small>
            </div>
          </div>
        </section>

        <section className="reports-charts-grid">
          <div className="reports-panel reports-revenue-panel">
            <div className="reports-panel-heading">
              <div>
                <h2>Revenue Overview</h2>
                <p>Payments received during the selected period.</p>
              </div>
              <span className="reports-panel-icon">
                <TrendingUp size={18} />
              </span>
            </div>

            <div className="reports-chart">
              {revenueChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueChartData}>
                    <defs>
                      <linearGradient
                        id="revenueFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#536b3d"
                          stopOpacity={0.25}
                        />
                        <stop
                          offset="95%"
                          stopColor="#536b3d"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#eeeeea"
                    />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11, fill: "#85887e" }}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: "#85887e" }}
                      tickFormatter={(value) => `₦${value / 1000}k`}
                      width={55}
                    />
                    <Tooltip
                      formatter={(value) => [formatCurrency(value), "Revenue"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="amount"
                      stroke="#536b3d"
                      strokeWidth={2.5}
                      fill="url(#revenueFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="reports-no-data">
                  No payment data for this period.
                </div>
              )}
            </div>
          </div>

          <div className="reports-panel reports-occupancy-panel">
            <div className="reports-panel-heading">
              <div>
                <h2>Room Occupancy</h2>
                <p>Current room distribution.</p>
              </div>
              <span className="reports-panel-icon">
                <BedDouble size={18} />
              </span>
            </div>

            <div className="reports-donut-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={roomData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius="62%"
                    outerRadius="85%"
                    paddingAngle={3}
                  >
                    {roomData.map((entry, index) => (
                      <Cell key={entry.name} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="reports-donut-center">
                <strong>{occupancyRate}%</strong>
                <span>Occupied</span>
              </div>
            </div>

            <div className="reports-legend">
              {roomData.map((room, index) => (
                <div key={room.name}>
                  <span>
                    <i style={{ background: COLORS[index] }} />
                    {room.name}
                  </span>
                  <strong>{room.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="reports-bottom-grid">
          <div className="reports-panel">
            <div className="reports-panel-heading">
              <div>
                <h2>Reservation Summary</h2>
                <p>Booking status within the selected period.</p>
              </div>
              <ClipboardList size={19} />
            </div>

            <div className="reports-reservation-list">
              {[
                ["Confirmed", reservationCounts.confirmed],
                ["Pending", reservationCounts.pending],
                ["Checked-in", reservationCounts.checkedIn],
                ["Checked-out", reservationCounts.checkedOut],
                ["Cancelled", reservationCounts.cancelled],
              ].map(([label, value]) => (
                <div className="reports-reservation-row" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                  <div className="reports-progress-track">
                    <div
                      style={{
                        width: `${
                          reservationCounts.total
                            ? (value / reservationCounts.total) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="reports-panel">
            <div className="reports-panel-heading">
              <div>
                <h2>Payment Methods</h2>
                <p>Revenue by payment method.</p>
              </div>
              <CreditCard size={19} />
            </div>

            {paymentMethods.length > 0 ? (
              <div className="reports-method-list">
                {paymentMethods.map((method, index) => (
                  <div className="reports-method-row" key={method.name}>
                    <div className={`reports-method-icon method-${index % 3}`}>
                      {method.name === "Cash" ? (
                        <Wallet size={18} />
                      ) : method.name === "POS" ? (
                        <CreditCard size={18} />
                      ) : (
                        <FileSpreadsheet size={18} />
                      )}
                    </div>
                    <div className="reports-method-info">
                      <strong>{method.name}</strong>
                      <span>{formatCurrency(method.amount)}</span>
                    </div>
                    <span className="reports-method-share">
                      {revenue
                        ? `${((method.amount / revenue) * 100).toFixed(0)}%`
                        : "0%"}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="reports-no-data">
                No payment data for this period.
              </div>
            )}
          </div>

          <div className="reports-panel">
            <div className="reports-panel-heading">
              <div>
                <h2>Housekeeping Status</h2>
                <p>Current room cleaning overview.</p>
              </div>
              <Sparkles size={19} />
            </div>

            <div className="reports-housekeeping-list">
              {housekeepingData.map((item, index) => (
                <div className="reports-housekeeping-row" key={item.name}>
                  <span
                    className="reports-housekeeping-dot"
                    style={{ background: COLORS[index] }}
                  />
                  <span>{item.name}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="reports-panel reports-transactions-panel">
          <div className="reports-panel-heading">
            <div>
              <h2>Recent Payment Transactions</h2>
              <p>Transactions within the selected reporting period.</p>
            </div>
            <span className="reports-transaction-count">
              {filteredPayments.length} transactions
            </span>
          </div>

          <div className="reports-table-wrapper">
            <table className="reports-table">
              <thead>
                <tr>
                  <th>Payment ID</th>
                  <th>Guest</th>
                  <th>Date</th>
                  <th>Payment Method</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.length > 0 ? (
                  filteredPayments.map((payment) => (
                    <tr key={payment.id}>
                      <td className="reports-payment-id">{payment.id}</td>
                      <td>{payment.guest}</td>
                      <td>{payment.date}</td>
                      <td>{payment.method}</td>
                      <td className="reports-amount">
                        {formatCurrency(payment.amount)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="reports-no-data">
                      No transactions found for this period.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Reports;
