import { useState } from "react";
import {
  Hotel,
  Settings as SettingsIcon,
  CalendarDays,
  Bell,
  ShieldCheck,
  Palette,
  Save,
  Building2,
  Mail,
  Phone,
  MapPin,
  Clock,
  Globe,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import "../css/Settings.css";

const initialSettings = {
  hotelName: "FUNSHO HOTEL",
  email: "info@funshohotel.com",
  phone: "+234 800 000 0000",
  address: "Lagos, Nigeria",
  description: "Stay Relaxed. Feel at Home.",
  currency: "NGN",
  timezone: "Africa/Lagos",
  dateFormat: "DD/MM/YYYY",
  language: "English",
  checkInTime: "14:00",
  checkOutTime: "12:00",
  cancellationHours: "24",
  advanceBookingDays: "90",
  emailNotifications: true,
  reservationAlerts: true,
  paymentAlerts: true,
  checkInAlerts: true,
  housekeepingAlerts: true,
  securityAlerts: true,
  theme: "light",
};

const sections = [
  { id: "profile", label: "Hotel Profile", icon: Hotel },
  { id: "general", label: "General Preferences", icon: SettingsIcon },
  { id: "booking", label: "Booking Settings", icon: CalendarDays },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "appearance", label: "Appearance", icon: Palette },
];

function Settings() {
  const [activeSection, setActiveSection] = useState("profile");
  const [settings, setSettings] = useState(initialSettings);
  const [saveMessage, setSaveMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordMessage, setPasswordMessage] = useState("");

  const updateSetting = (field, value) => {
    setSettings((current) => ({
      ...current,
      [field]: value,
    }));
    setSaveMessage("");
  };

  const saveSettings = (event) => {
    event.preventDefault();
    setSaveMessage(
      "Your changes are currently saved for this session. Connect the settings API to store them permanently.",
    );
  };

  const handlePasswordChange = (event) => {
    event.preventDefault();
    setPasswordMessage("");

    if (!passwordData.currentPassword || !passwordData.newPassword) {
      setPasswordMessage("Please complete all password fields.");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordMessage(
        "Your new password must contain at least 8 characters.",
      );
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordMessage("The new passwords do not match.");
      return;
    }

    setPasswordMessage(
      "Password validation passed. A secure backend password-change endpoint is required to complete this action.",
    );
  };

  const renderSaveButton = () => (
    <div className="settings-save-area">
      <button type="submit" className="settings-save-button">
        <Save size={16} />
        Save Changes
      </button>

      {saveMessage && (
        <p className="settings-save-message">
          <CheckCircle2 size={15} />
          {saveMessage}
        </p>
      )}
    </div>
  );

  const renderProfile = () => (
    <form onSubmit={saveSettings} className="settings-form">
      <div className="settings-section-heading">
        <div>
          <h2>Hotel Profile</h2>
          <p>Manage your hotel's contact and business information.</p>
        </div>
      </div>

      <div className="settings-logo-area">
        <div className="settings-hotel-logo">
          <Hotel size={30} />
        </div>
        <div>
          <h3>{settings.hotelName}</h3>
          <p>Hotel business profile</p>
        </div>
      </div>

      <div className="settings-form-grid">
        <div className="settings-field">
          <label>Hotel Name</label>
          <div className="settings-input-wrap">
            <Building2 size={17} />
            <input
              value={settings.hotelName}
              onChange={(e) => updateSetting("hotelName", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="settings-field">
          <label>Email Address</label>
          <div className="settings-input-wrap">
            <Mail size={17} />
            <input
              type="email"
              value={settings.email}
              onChange={(e) => updateSetting("email", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="settings-field">
          <label>Phone Number</label>
          <div className="settings-input-wrap">
            <Phone size={17} />
            <input
              value={settings.phone}
              onChange={(e) => updateSetting("phone", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="settings-field">
          <label>Hotel Address</label>
          <div className="settings-input-wrap">
            <MapPin size={17} />
            <input
              value={settings.address}
              onChange={(e) => updateSetting("address", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="settings-field full-width">
          <label>Hotel Tagline / Description</label>
          <textarea
            rows="3"
            value={settings.description}
            onChange={(e) => updateSetting("description", e.target.value)}
          />
        </div>
      </div>

      {renderSaveButton()}
    </form>
  );

  const renderGeneral = () => (
    <form onSubmit={saveSettings} className="settings-form">
      <div className="settings-section-heading">
        <div>
          <h2>General Preferences</h2>
          <p>
            Set the default formats and preferences used throughout the system.
          </p>
        </div>
      </div>

      <div className="settings-form-grid">
        <div className="settings-field">
          <label>Currency</label>
          <select
            value={settings.currency}
            onChange={(e) => updateSetting("currency", e.target.value)}
          >
            <option value="NGN">Nigerian Naira (₦)</option>
            <option value="USD">US Dollar ($)</option>
            <option value="GBP">British Pound (£)</option>
            <option value="EUR">Euro (€)</option>
          </select>
        </div>

        <div className="settings-field">
          <label>Timezone</label>
          <div className="settings-input-wrap">
            <Globe size={17} />
            <select
              value={settings.timezone}
              onChange={(e) => updateSetting("timezone", e.target.value)}
            >
              <option value="Africa/Lagos">Africa/Lagos (WAT)</option>
              <option value="Europe/London">Europe/London</option>
              <option value="America/New_York">America/New York</option>
              <option value="UTC">UTC</option>
            </select>
          </div>
        </div>

        <div className="settings-field">
          <label>Date Format</label>
          <select
            value={settings.dateFormat}
            onChange={(e) => updateSetting("dateFormat", e.target.value)}
          >
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>

        <div className="settings-field">
          <label>System Language</label>
          <select
            value={settings.language}
            onChange={(e) => updateSetting("language", e.target.value)}
          >
            <option value="English">English</option>
          </select>
        </div>
      </div>

      <div className="settings-info-box">
        <InfoIcon />
        <p>
          These preferences will determine how dates, times and financial
          amounts are displayed throughout the hotel management system.
        </p>
      </div>

      {renderSaveButton()}
    </form>
  );

  const renderBooking = () => (
    <form onSubmit={saveSettings} className="settings-form">
      <div className="settings-section-heading">
        <div>
          <h2>Booking Settings</h2>
          <p>Configure the hotel's standard booking and stay policies.</p>
        </div>
      </div>

      <div className="settings-form-grid">
        <div className="settings-field">
          <label>Standard Check-in Time</label>
          <div className="settings-input-wrap">
            <Clock size={17} />
            <input
              type="time"
              value={settings.checkInTime}
              onChange={(e) => updateSetting("checkInTime", e.target.value)}
            />
          </div>
        </div>

        <div className="settings-field">
          <label>Standard Check-out Time</label>
          <div className="settings-input-wrap">
            <Clock size={17} />
            <input
              type="time"
              value={settings.checkOutTime}
              onChange={(e) => updateSetting("checkOutTime", e.target.value)}
            />
          </div>
        </div>

        <div className="settings-field">
          <label>Cancellation Notice (Hours)</label>
          <input
            type="number"
            min="0"
            value={settings.cancellationHours}
            onChange={(e) => updateSetting("cancellationHours", e.target.value)}
          />
          <small>Minimum notice required for a cancellation.</small>
        </div>

        <div className="settings-field">
          <label>Advance Booking Limit (Days)</label>
          <input
            type="number"
            min="1"
            value={settings.advanceBookingDays}
            onChange={(e) =>
              updateSetting("advanceBookingDays", e.target.value)
            }
          />
          <small>How far in advance guests can make reservations.</small>
        </div>
      </div>

      <div className="settings-info-box">
        <InfoIcon />
        <p>
          These are standard hotel policies. Any exceptions or special
          arrangements should be handled on the individual reservation.
        </p>
      </div>

      {renderSaveButton()}
    </form>
  );

  const notificationOptions = [
    {
      key: "emailNotifications",
      title: "Email Notifications",
      description: "Enable email notifications for supported hotel events.",
    },
    {
      key: "reservationAlerts",
      title: "New Reservations",
      description: "Receive alerts when a new reservation is created.",
    },
    {
      key: "paymentAlerts",
      title: "Payment Updates",
      description: "Receive alerts when payments are recorded or updated.",
    },
    {
      key: "checkInAlerts",
      title: "Guest Check-in and Check-out",
      description: "Receive alerts when guests arrive or depart.",
    },
    {
      key: "housekeepingAlerts",
      title: "Housekeeping Updates",
      description: "Receive alerts about room cleaning and inspection tasks.",
    },
    {
      key: "securityAlerts",
      title: "Security Alerts",
      description: "Receive important account and system security alerts.",
    },
  ];

  const renderNotifications = () => (
    <form onSubmit={saveSettings} className="settings-form">
      <div className="settings-section-heading">
        <div>
          <h2>Notification Preferences</h2>
          <p>Choose which events you want to receive alerts about.</p>
        </div>
      </div>

      <div className="settings-toggle-list">
        {notificationOptions.map((option) => (
          <div className="settings-toggle-row" key={option.key}>
            <div>
              <h3>{option.title}</h3>
              <p>{option.description}</p>
            </div>

            <label className="settings-switch">
              <input
                type="checkbox"
                checked={settings[option.key]}
                onChange={(e) => updateSetting(option.key, e.target.checked)}
              />
              <span />
            </label>
          </div>
        ))}
      </div>

      {renderSaveButton()}
    </form>
  );

  const renderSecurity = () => (
    <form onSubmit={handlePasswordChange} className="settings-form">
      <div className="settings-section-heading">
        <div>
          <h2>Account Security</h2>
          <p>Manage your account password and security settings.</p>
        </div>
      </div>

      <div className="settings-security-notice">
        <ShieldCheck size={23} />
        <div>
          <h3>Protect your account</h3>
          <p>
            Use a strong password and never share your login credentials with
            other staff members.
          </p>
        </div>
      </div>

      <div className="settings-password-fields">
        <div className="settings-field">
          <label>Current Password</label>
          <div className="settings-input-wrap password-wrap">
            <LockKeyhole size={17} />
            <input
              type={showPassword ? "text" : "password"}
              value={passwordData.currentPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  currentPassword: e.target.value,
                })
              }
              placeholder="Enter current password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <div className="settings-field">
          <label>New Password</label>
          <input
            type="password"
            value={passwordData.newPassword}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                newPassword: e.target.value,
              })
            }
            placeholder="Enter new password"
          />
        </div>

        <div className="settings-field">
          <label>Confirm New Password</label>
          <input
            type="password"
            value={passwordData.confirmPassword}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                confirmPassword: e.target.value,
              })
            }
            placeholder="Confirm new password"
          />
        </div>
      </div>

      {passwordMessage && (
        <p className="settings-password-message">{passwordMessage}</p>
      )}

      <div className="settings-save-area">
        <button type="submit" className="settings-save-button">
          <ShieldCheck size={16} />
          Update Password
        </button>
      </div>
    </form>
  );

  const renderAppearance = () => (
    <form onSubmit={saveSettings} className="settings-form">
      <div className="settings-section-heading">
        <div>
          <h2>Appearance</h2>
          <p>Choose your preferred dashboard appearance.</p>
        </div>
      </div>

      <div className="settings-appearance-options">
        <button
          type="button"
          className={`settings-theme-option ${
            settings.theme === "light" ? "selected" : ""
          }`}
          onClick={() => updateSetting("theme", "light")}
        >
          <div className="theme-preview light-preview">
            <div />
            <span />
            <span />
          </div>
          <strong>Light Mode</strong>
          <small>Clean and bright appearance</small>
        </button>

        <button
          type="button"
          className={`settings-theme-option ${
            settings.theme === "dark" ? "selected" : ""
          }`}
          onClick={() => updateSetting("theme", "dark")}
        >
          <div className="theme-preview dark-preview">
            <div />
            <span />
            <span />
          </div>
          <strong>Dark Mode</strong>
          <small>Dark background appearance</small>
        </button>
      </div>

      <div className="settings-info-box">
        <InfoIcon />
        <p>
          The theme selection is currently a preference preview. Applying it
          across the entire dashboard will require connecting it to the
          application's global theme system.
        </p>
      </div>

      {renderSaveButton()}
    </form>
  );

  const renderActiveSection = () => {
    switch (activeSection) {
      case "profile":
        return renderProfile();
      case "general":
        return renderGeneral();
      case "booking":
        return renderBooking();
      case "notifications":
        return renderNotifications();
      case "security":
        return renderSecurity();
      case "appearance":
        return renderAppearance();
      default:
        return renderProfile();
    }
  };

  return (
    <div className="settings-layout">
      <Sidebar />

      <main className="settings-page">
        <div className="settings-header">
          <div>
            <span className="settings-breadcrumb">Dashboard / Settings</span>
            <h1>Settings</h1>
            <p>Manage your hotel system and preferences.</p>
          </div>

          <div className="settings-header-icon">
            <SettingsIcon size={23} />
          </div>
        </div>

        <div className="settings-container">
          <aside className="settings-navigation">
            <h3>SETTINGS MENU</h3>

            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <button
                  key={section.id}
                  className={activeSection === section.id ? "active" : ""}
                  onClick={() => {
                    setActiveSection(section.id);
                    setSaveMessage("");
                    setPasswordMessage("");
                  }}
                >
                  <Icon size={18} />
                  <span>{section.label}</span>
                </button>
              );
            })}
          </aside>

          <section className="settings-main-content">
            {renderActiveSection()}
          </section>
        </div>
      </main>
    </div>
  );
}

function InfoIcon() {
  return <CheckCircle2 size={18} />;
}

export default Settings;
