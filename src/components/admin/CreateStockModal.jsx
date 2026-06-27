import { useState } from "react";
import { X, Building2, Hash, Briefcase, IndianRupee, Loader2 } from "lucide-react";
import { createStock } from "../../services/adminService";

function CreateStockModal({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    companyName: "",
    symbol: "",
    sector: "",
    currentPrice: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company name is required";
    } else if (formData.companyName.trim().length < 2) {
      newErrors.companyName = "Company name must be at least 2 characters";
    }
    
    if (!formData.symbol.trim()) {
      newErrors.symbol = "Stock symbol is required";
    } else if (!/^[A-Z0-9]{1,10}$/.test(formData.symbol.trim().toUpperCase())) {
      newErrors.symbol = "Symbol must be 1-10 uppercase letters/numbers";
    }
    
    if (!formData.sector.trim()) {
      newErrors.sector = "Sector is required";
    }
    
    if (!formData.currentPrice || formData.currentPrice <= 0) {
      newErrors.currentPrice = "Price must be greater than 0";
    } else if (formData.currentPrice > 1000000) {
      newErrors.currentPrice = "Price seems too high";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Auto-capitalize symbol
    if (name === "symbol") {
      setFormData({ ...formData, [name]: value.toUpperCase() });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    
    // Clear error for the field being edited
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    
    if (!validateForm()) return;
    
    setLoading(true);
    
    try {
      const formattedData = {
        ...formData,
        symbol: formData.symbol.trim().toUpperCase(),
        currentPrice: parseFloat(formData.currentPrice),
      };
      
      await createStock(formattedData);
      onSuccess();
      onClose();
      resetForm();
    } catch (error) {
      console.error("Failed to create stock:", error);
      setSubmitError(
        error.response?.data?.message || 
        "Failed to create stock. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      companyName: "",
      symbol: "",
      sector: "",
      currentPrice: "",
    });
    setErrors({});
    setSubmitError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={handleClose}
    >
      <div 
        className="bg-slate-900 w-full max-w-lg rounded-2xl border border-slate-800 shadow-2xl transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-500/10 rounded-lg">
              <Building2 className="w-5 h-5 text-cyan-400" />
            </div>
            <h2 className="text-xl font-bold text-white">
              Add New Stock
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors group"
            disabled={loading}
          >
            <X className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Company Name
            </label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                name="companyName"
                placeholder="Enter company name"
                value={formData.companyName}
                onChange={handleChange}
                disabled={loading}
                className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800 border text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  errors.companyName 
                    ? "border-red-500 focus:ring-red-500/50" 
                    : "border-slate-700 focus:ring-cyan-500/50 focus:border-cyan-500"
                }`}
              />
            </div>
            {errors.companyName && (
              <p className="mt-1.5 text-sm text-red-400 flex items-center gap-1">
                <span className="inline-block w-1 h-1 bg-red-400 rounded-full"></span>
                {errors.companyName}
              </p>
            )}
          </div>

          {/* Symbol */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Stock Symbol
            </label>
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                name="symbol"
                placeholder="e.g., RELIANCE"
                value={formData.symbol}
                onChange={handleChange}
                disabled={loading}
                maxLength={10}
                className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800 border text-white placeholder-slate-500 uppercase focus:outline-none focus:ring-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  errors.symbol 
                    ? "border-red-500 focus:ring-red-500/50" 
                    : "border-slate-700 focus:ring-cyan-500/50 focus:border-cyan-500"
                }`}
              />
            </div>
            {errors.symbol && (
              <p className="mt-1.5 text-sm text-red-400 flex items-center gap-1">
                <span className="inline-block w-1 h-1 bg-red-400 rounded-full"></span>
                {errors.symbol}
              </p>
            )}
          </div>

          {/* Sector */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Sector
            </label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                name="sector"
                placeholder="e.g., Technology, Finance"
                value={formData.sector}
                onChange={handleChange}
                disabled={loading}
                className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800 border text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  errors.sector 
                    ? "border-red-500 focus:ring-red-500/50" 
                    : "border-slate-700 focus:ring-cyan-500/50 focus:border-cyan-500"
                }`}
              />
            </div>
            {errors.sector && (
              <p className="mt-1.5 text-sm text-red-400 flex items-center gap-1">
                <span className="inline-block w-1 h-1 bg-red-400 rounded-full"></span>
                {errors.sector}
              </p>
            )}
          </div>

          {/* Current Price */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Current Price (₹)
            </label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="number"
                name="currentPrice"
                placeholder="Enter price per share"
                value={formData.currentPrice}
                onChange={handleChange}
                disabled={loading}
                min="0.01"
                step="0.01"
                className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800 border text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  errors.currentPrice 
                    ? "border-red-500 focus:ring-red-500/50" 
                    : "border-slate-700 focus:ring-cyan-500/50 focus:border-cyan-500"
                }`}
              />
            </div>
            {errors.currentPrice && (
              <p className="mt-1.5 text-sm text-red-400 flex items-center gap-1">
                <span className="inline-block w-1 h-1 bg-red-400 rounded-full"></span>
                {errors.currentPrice}
              </p>
            )}
          </div>

          {/* Submit Error */}
          {submitError && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
              <p className="text-sm text-red-400 text-center">{submitError}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed border border-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Building2 className="w-5 h-5" />
                  Create Stock
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateStockModal;