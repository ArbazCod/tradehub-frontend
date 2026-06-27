import { useState } from "react";
import orderService from "../../services/orderService";

function BuyModal({ stock, onClose, onSuccess }) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const totalCost =
    quantity * stock.currentPrice;

  const handleBuy = async () => {
    try {
      setLoading(true);

      await orderService.buyStock(
        stock._id,
        quantity
      );

      alert("Stock purchased successfully");

      onSuccess?.();
      onClose?.();
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          "Failed to purchase stock"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">
          Buy Stock
        </h2>

        <div className="space-y-3">
          <p>
            <strong>Company:</strong>{" "}
            {stock.companyName}
          </p>

          <p>
            <strong>Symbol:</strong>{" "}
            {stock.symbol}
          </p>

          <p>
            <strong>Price:</strong> ₹
            {stock.currentPrice}
          </p>

          <div>
            <label className="block mb-2">
              Quantity
            </label>

            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) =>
                setQuantity(
                  Number(e.target.value)
                )
              }
              className="w-full border rounded-lg p-2"
            />
          </div>

          <div className="bg-slate-100 p-3 rounded-lg">
            <strong>Total:</strong> ₹
            {totalCost.toLocaleString()}
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 border rounded-lg py-2"
          >
            Cancel
          </button>

          <button
            onClick={handleBuy}
            disabled={loading}
            className="flex-1 bg-blue-600 text-white rounded-lg py-2"
          >
            {loading
              ? "Processing..."
              : "Confirm Buy"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BuyModal;