import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteAccount } from "../services/userService";

function Settings() {
  const navigate = useNavigate();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [portfolioAlerts, setPortfolioAlerts] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteAccount = async () => {
    if (deleteConfirmText !== "DELETE") return;
    
    setIsDeleting(true);
    try {
      await deleteAccount();
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Failed to delete account. Please try again.");
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const resetDeleteModal = () => {
    setShowDeleteModal(false);
    setDeleteConfirmText("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800">
            Settings
          </h1>
          <p className="mt-2 text-slate-500">
            Manage your TradeHub account preferences and security settings.
          </p>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-3xl border border-blue-100 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-slate-800">
              Notification Preferences
            </h2>
          </div>

          <div className="space-y-4">
            <Toggle
              label="Email Notifications"
              description="Receive important updates and market alerts by email."
              checked={emailNotifications}
              onChange={setEmailNotifications}
            />
            
            <div className="h-px bg-slate-100"></div>
            
            <Toggle
              label="Push Notifications"
              description="Receive real-time browser notifications for trades."
              checked={pushNotifications}
              onChange={setPushNotifications}
            />
            
            <div className="h-px bg-slate-100"></div>
            
            <Toggle
              label="Portfolio Alerts"
              description="Get instant alerts for portfolio activity and price changes."
              checked={portfolioAlerts}
              onChange={setPortfolioAlerts}
            />
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-3xl border border-blue-100 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 bg-green-100 rounded-xl flex items-center justify-center">
              <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-slate-800">
              Security
            </h2>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => navigate("/dashboard/profile")}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl font-medium shadow-[0_4px_6px_-1px_rgba(37,99,235,0.2)] hover:shadow-[0_20px_25px_-5px_rgba(37,99,235,0.2)] transition-all flex items-center gap-2"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
              Change Password
            </button>
            <p className="text-slate-500 text-sm">
              Password management and two-factor authentication are available from your Profile page.
            </p>
          </div>
        </div>

        {/* Account Management */}
        <div className="bg-white rounded-3xl border border-red-100 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 bg-red-100 rounded-xl flex items-center justify-center">
              <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-slate-800">
              Account Management
            </h2>
          </div>

          <div className="p-4 bg-red-50 rounded-2xl border border-red-100 mb-4">
            <div className="flex gap-3">
              <span className="text-xl flex-shrink-0">⚠️</span>
              <div>
                <p className="text-red-700 text-sm font-semibold mb-1">
                  Danger Zone
                </p>
                <p className="text-red-600 text-sm">
                  This action is permanent and cannot be undone. All your data, trades, portfolio information, and account history will be permanently deleted.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowDeleteModal(true)}
            className="w-full sm:w-auto px-6 py-3 bg-white border-2 border-red-300 hover:bg-red-600 hover:border-red-600 text-red-600 hover:text-white rounded-2xl font-medium transition-all flex items-center gap-2"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete Account
          </button>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-4">
          <button
            onClick={() => alert("Settings saved successfully!")}
            className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-2xl font-medium shadow-[0_4px_6px_-1px_rgba(34,197,94,0.2)] hover:shadow-[0_20px_25px_-5px_rgba(34,197,94,0.2)] transition-all flex items-center gap-2"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Save Settings
          </button>
        </div>
      </div>

      {/* Delete Account Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={resetDeleteModal}
          ></div>

          {/* Modal */}
          <div className="relative bg-white rounded-3xl border border-red-100 shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95">
            {/* Warning Icon */}
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>

            <h2 className="text-xl font-bold text-slate-800 text-center mb-2">
              Delete Account
            </h2>
            
            <p className="text-slate-600 text-sm text-center mb-6">
              This action cannot be undone. All your data will be permanently removed including your portfolio, trade history, and settings.
            </p>

            {/* What will be deleted */}
            <div className="bg-slate-50 rounded-xl p-4 mb-6">
              <p className="text-xs font-semibold text-slate-700 mb-2 uppercase">
                The following will be deleted:
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Portfolio and holdings data
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Trade history and transactions
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Account settings and preferences
                </li>
              </ul>
            </div>

            {/* Confirmation Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Type <span className="font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">DELETE</span> to confirm
              </label>
              <input
                type="text"
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                placeholder="DELETE"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:border-red-400 focus:ring-2 focus:ring-red-200 outline-none transition-all font-medium"
                autoFocus
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={resetDeleteModal}
                className="flex-1 px-4 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-medium transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleteConfirmText !== "DELETE" || isDeleting}
                className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                  deleteConfirmText === "DELETE" && !isDeleting
                    ? "bg-red-600 hover:bg-red-700 text-white shadow-[0_4px_6px_-1px_rgba(220,38,38,0.2)]"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                {isDeleting ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Deleting...
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete Account
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-1">
      <div className="flex-1">
        <h3 className="text-slate-800 font-medium">
          {label}
        </h3>
        <p className="text-slate-500 text-sm mt-0.5">
          {description}
        </p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-14 h-8 rounded-full transition-all duration-300 ${
          checked
            ? "bg-blue-600 shadow-[0_4px_6px_-1px_rgba(37,99,235,0.2)]"
            : "bg-slate-300"
        }`}
      >
        <div
          className={`absolute top-0.5 w-7 h-7 rounded-full bg-white shadow-md transition-all duration-300 ${
            checked ? "right-0.5" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

export default Settings;