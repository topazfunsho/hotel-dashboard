import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Wallet,
  TrendingUp,
  Clock,
  CreditCard,
  Banknote,
  Building2,
  Eye,
  X,
  Receipt,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  Filter,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import "../css/Payments.css";

const initialPayments = [
  {
    id: "PAY-1001",
    guest: "Michael Johnson",
    bookingRef: "BK-2026-001",
    room: "101",
    totalAmount: 180000,
    amountPaid: 180000,
    method: "Bank Transfer",
    date: "2026-11-29",
    reference: "TRF-982341",
  },
  {
    id: "PAY-1002",
    guest: "Sarah Williams",
    bookingRef: "BK-2026-002",
    room: "203",
    totalAmount: 130000,
    amountPaid: 80000,
    method: "POS",
    date: "2026-11-29",
    reference: "POS-782341",
  },
  {
    id: "PAY-1003",
    guest: "David Anderson",
    bookingRef: "BK-2026-003",
    room: "102",
    totalAmount: 90000,
    amountPaid: 50000,
    method: "Cash",
    date: "2026-11-28",
    reference: "CASH-1003",
  },
  {
    id: "PAY-1004",
    guest: "Grace Thompson",
    bookingRef: "BK-2026-004",
    room: "301",
    totalAmount: 360000,
    amountPaid: 360000,
    method: "Bank Transfer",
    date: "2026-11-27",
    reference: "TRF-672341",
  },
  {
    id: "PAY-1005",
    guest: "Daniel Smith",
    bookingRef: "BK-2026-005",
    room: "202",
    totalAmount: 190000,
    amountPaid: 100000,
    method: "Cash",
    date: "2026-11-26",
    reference: "CASH-1005",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const getPaymentStatus = (payment) => {
  if (payment.amountPaid <= 0) return "Unpaid";
  if (payment.amountPaid >= payment.totalAmount) return "Paid";
  return "Partial";
};

const Payments = () => {
  const [payments, setPayments] = useState(initialPayments);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [formData, setFormData] = useState({
    bookingRef: "",
    guest: "",
    room: "",
    totalAmount: "",
    amount: "",
    method: "Cash",
    reference: "",
  });
  const [formError, setFormError] = useState("");

  const totals = useMemo(() => {
    const collected = payments.reduce(
      (sum, payment) => sum + payment.amountPaid,
      0,
    );

    const expected = payments.reduce(
      (sum, payment) => sum + payment.totalAmount,
      0,
    );

    return {
      collected,
      outstanding: Math.max(expected - collected, 0),
      expected,
      count: payments.length,
    };
  }, [payments]);

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const status = getPaymentStatus(payment);

      const matchesSearch = [
        payment.id,
        payment.guest,
        payment.bookingRef,
        payment.room,
        payment.reference,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === "All" || status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [payments, searchTerm, statusFilter]);

  const openNewPayment = () => {
    setFormData({
      bookingRef: "",
      guest: "",
      room: "",
      totalAmount: "",
      amount: "",
      method: "Cash",
      reference: "",
    });
    setFormError("");
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    const totalAmount = Number(formData.totalAmount);
    const amount = Number(formData.amount);

    if (
      !formData.bookingRef.trim() ||
      !formData.guest.trim() ||
      !formData.room.trim() ||
      !totalAmount ||
      !amount
    ) {
      setFormError("Please complete all required fields.");
      return;
    }

    if (totalAmount <= 0 || amount <= 0) {
      setFormError("Amounts must be greater than zero.");
      return;
    }

    if (amount > totalAmount) {
      setFormError("Payment cannot exceed the total booking amount.");
      return;
    }

    const newPayment = {
      id: `PAY-${Date.now().toString().slice(-6)}`,
      guest: formData.guest.trim(),
      bookingRef: formData.bookingRef.trim(),
      room: formData.room.trim(),
      totalAmount,
      amountPaid: amount,
      method: formData.method,
      date: new Date().toISOString().slice(0, 10),
      reference: formData.reference.trim() || "N/A",
    };

    setPayments((previous) => [newPayment, ...previous]);
    setShowModal(false);
  };

  const recordAdditionalPayment = (payment) => {
    const balance = payment.totalAmount - payment.amountPaid;
    const amount = window.prompt(
      `Outstanding balance: ${formatCurrency(balance)}\nEnter additional payment amount:`,
    );

    if (amount === null) return;

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      window.alert("Please enter a valid payment amount.");
      return;
    }

    if (numericAmount > balance) {
      window.alert("Payment cannot exceed the outstanding balance.");
      return;
    }

    setPayments((previous) =>
      previous.map((item) =>
        item.id === payment.id
          ? { ...item, amountPaid: item.amountPaid + numericAmount }
          : item,
      ),
    );

    setSelectedPayment(null);
  };

  const today = new Date().toISOString().slice(0, 10);

  const todayCollection = payments
    .filter((payment) => payment.date === today)
    .reduce((sum, payment) => sum + payment.amountPaid, 0);

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main payments-page">
        <div className="payments-header">
          <div>
            <span className="payments-breadcrumb">Finance / Payments</span>
            <h1>Payments</h1>
            <p>Monitor transactions and manage guest payments.</p>
          </div>

          <button className="payment-primary-btn" onClick={openNewPayment}>
            <Plus size={18} />
            Record Payment
          </button>
        </div>

        <section className="payment-stats">
          <div className="payment-stat-card">
            <div className="payment-stat-icon green">
              <Wallet size={21} />
            </div>
            <div>
              <span>Total Collected</span>
              <h2>{formatCurrency(totals.collected)}</h2>
              <small>All recorded payments</small>
            </div>
          </div>

          <div className="payment-stat-card">
            <div className="payment-stat-icon orange">
              <Clock size={21} />
            </div>
            <div>
              <span>Outstanding Balance</span>
              <h2>{formatCurrency(totals.outstanding)}</h2>
              <small>Amount yet to be paid</small>
            </div>
          </div>

          <div className="payment-stat-card">
            <div className="payment-stat-icon blue">
              <TrendingUp size={21} />
            </div>
            <div>
              <span>Expected Revenue</span>
              <h2>{formatCurrency(totals.expected)}</h2>
              <small>Total booking amounts</small>
            </div>
          </div>

          <div className="payment-stat-card">
            <div className="payment-stat-icon purple">
              <Banknote size={21} />
            </div>
            <div>
              <span>Today's Collection</span>
              <h2>{formatCurrency(todayCollection)}</h2>
              <small>Payments recorded today</small>
            </div>
          </div>
        </section>

        <section className="payment-content">
          <div className="payment-section-heading">
            <div>
              <h2>Payment Records</h2>
              <p>View and manage transactions recorded at the hotel.</p>
            </div>
            <span className="payment-record-count">
              {filteredPayments.length} records
            </span>
          </div>

          <div className="payment-toolbar">
            <div className="payment-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search guest, booking or payment reference..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="payment-filter">
              <Filter size={17} />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Payments</option>
                <option value="Paid">Paid</option>
                <option value="Partial">Partially Paid</option>
                <option value="Unpaid">Unpaid</option>
              </select>
            </div>
          </div>

          <div className="payment-table-wrapper">
            <table className="payment-table">
              <thead>
                <tr>
                  <th>Payment ID</th>
                  <th>Guest</th>
                  <th>Booking Ref.</th>
                  <th>Total Amount</th>
                  <th>Amount Paid</th>
                  <th>Balance</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredPayments.map((payment) => {
                  const status = getPaymentStatus(payment);
                  const balance = payment.totalAmount - payment.amountPaid;

                  return (
                    <tr key={payment.id}>
                      <td className="payment-id">{payment.id}</td>
                      <td>
                        <strong>{payment.guest}</strong>
                        <small>Room {payment.room}</small>
                      </td>
                      <td>{payment.bookingRef}</td>
                      <td>{formatCurrency(payment.totalAmount)}</td>
                      <td className="amount-paid">
                        {formatCurrency(payment.amountPaid)}
                      </td>
                      <td className={balance > 0 ? "amount-due" : ""}>
                        {formatCurrency(balance)}
                      </td>
                      <td>{payment.method}</td>
                      <td>
                        <span
                          className={`payment-status ${status.toLowerCase()}`}
                        >
                          {status}
                        </span>
                      </td>
                      <td>{payment.date}</td>
                      <td>
                        <button
                          className="payment-view-btn"
                          title="View payment"
                          onClick={() => setSelectedPayment(payment)}
                        >
                          <Eye size={17} />
                        </button>
                      </td>
                    </tr>
                  );
                })}

                {filteredPayments.length === 0 && (
                  <tr>
                    <td colSpan="10" className="payment-empty">
                      No payment records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {showModal && (
          <div
            className="payment-modal-overlay"
            onClick={() => setShowModal(false)}
          >
            <div className="payment-modal" onClick={(e) => e.stopPropagation()}>
              <div className="payment-modal-header">
                <div>
                  <h2>Record New Payment</h2>
                  <p>Enter the guest's booking and payment details.</p>
                </div>
                <button onClick={() => setShowModal(false)}>
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="payment-form-grid">
                  <label>
                    Guest Name *
                    <input
                      value={formData.guest}
                      onChange={(e) =>
                        setFormData({ ...formData, guest: e.target.value })
                      }
                      placeholder="Enter guest name"
                    />
                  </label>

                  <label>
                    Booking Reference *
                    <input
                      value={formData.bookingRef}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          bookingRef: e.target.value,
                        })
                      }
                      placeholder="e.g. BK-2026-006"
                    />
                  </label>

                  <label>
                    Room Number *
                    <input
                      value={formData.room}
                      onChange={(e) =>
                        setFormData({ ...formData, room: e.target.value })
                      }
                      placeholder="e.g. 104"
                    />
                  </label>

                  <label>
                    Total Booking Amount (₦) *
                    <input
                      type="number"
                      min="1"
                      value={formData.totalAmount}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          totalAmount: e.target.value,
                        })
                      }
                      placeholder="e.g. 150000"
                    />
                  </label>

                  <label>
                    Amount Received (₦) *
                    <input
                      type="number"
                      min="1"
                      value={formData.amount}
                      onChange={(e) =>
                        setFormData({ ...formData, amount: e.target.value })
                      }
                      placeholder="Enter amount received"
                    />
                  </label>

                  <label>
                    Payment Method *
                    <select
                      value={formData.method}
                      onChange={(e) =>
                        setFormData({ ...formData, method: e.target.value })
                      }
                    >
                      <option>Cash</option>
                      <option>Bank Transfer</option>
                      <option>POS</option>
                      <option>Online Payment</option>
                    </select>
                  </label>

                  <label className="payment-full-width">
                    Transaction Reference
                    <input
                      value={formData.reference}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          reference: e.target.value,
                        })
                      }
                      placeholder="Enter bank/POS transaction reference"
                    />
                  </label>
                </div>

                {formError && (
                  <p className="payment-form-error">
                    <AlertCircle size={16} />
                    {formError}
                  </p>
                )}

                <div className="payment-modal-actions">
                  <button
                    type="button"
                    className="payment-cancel-btn"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="payment-primary-btn">
                    <CheckCircle2 size={17} />
                    Save Payment
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {selectedPayment && (
          <div
            className="payment-modal-overlay"
            onClick={() => setSelectedPayment(null)}
          >
            <div
              className="payment-details-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="payment-modal-header">
                <div>
                  <span className="payment-breadcrumb">
                    Transaction details
                  </span>
                  <h2>{selectedPayment.id}</h2>
                </div>
                <button onClick={() => setSelectedPayment(null)}>
                  <X size={20} />
                </button>
              </div>

              <div className="payment-details-icon">
                <Receipt size={27} />
              </div>

              <h3>{selectedPayment.guest}</h3>
              <p className="payment-detail-booking">
                Booking: {selectedPayment.bookingRef}
              </p>

              <div className="payment-detail-list">
                <div>
                  <span>Room</span>
                  <strong>{selectedPayment.room}</strong>
                </div>
                <div>
                  <span>Total booking amount</span>
                  <strong>{formatCurrency(selectedPayment.totalAmount)}</strong>
                </div>
                <div>
                  <span>Amount paid</span>
                  <strong>{formatCurrency(selectedPayment.amountPaid)}</strong>
                </div>
                <div>
                  <span>Outstanding balance</span>
                  <strong>
                    {formatCurrency(
                      selectedPayment.totalAmount - selectedPayment.amountPaid,
                    )}
                  </strong>
                </div>
                <div>
                  <span>Payment method</span>
                  <strong>{selectedPayment.method}</strong>
                </div>
                <div>
                  <span>Transaction reference</span>
                  <strong>{selectedPayment.reference}</strong>
                </div>
                <div>
                  <span>Payment date</span>
                  <strong>{selectedPayment.date}</strong>
                </div>
                <div>
                  <span>Payment status</span>
                  <strong>
                    <span
                      className={`payment-status ${getPaymentStatus(
                        selectedPayment,
                      ).toLowerCase()}`}
                    >
                      {getPaymentStatus(selectedPayment)}
                    </span>
                  </strong>
                </div>
              </div>

              {selectedPayment.amountPaid < selectedPayment.totalAmount && (
                <button
                  className="payment-primary-btn payment-additional-btn"
                  onClick={() => recordAdditionalPayment(selectedPayment)}
                >
                  <Plus size={17} />
                  Record Additional Payment
                </button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Payments;
