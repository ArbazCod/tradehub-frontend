import { useState } from "react";
import orderService from "../../services/orderService";

function SellModal({
  holding,
  onClose,
  onSuccess,
}) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const totalAmount =
    quantity * holding.currentPrice;

  const handleSell = async () => {
    try {
      setLoading(true);

      await orderService.sellStock(
        holding.stock.id,
        quantity
      );

      alert("Stock sold successfully");

      onSuccess?.();
      onClose?.();
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          "Failed to sell stock"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">
          Sell Stock
        </h2>

        <div className="space-y-3">
          <p>
            <strong>Company:</strong>{" "}
            {holding.stock.companyName}
          </p>

          <p>
            <strong>Symbol:</strong>{" "}
            {holding.stock.symbol}
          </p>

          <p>
            <strong>Available Shares:</strong>{" "}
            {holding.quantity}
          </p>

          <p>
            <strong>Current Price:</strong> ₹
            {holding.currentPrice}
          </p>

          <div>
            <label className="block mb-2">
              Quantity
            </label>

            <input
              type="number"
              min="1"
              max={holding.quantity}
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
            <strong>Total Amount:</strong> ₹
            {totalAmount.toLocaleString()}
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
            onClick={handleSell}
            disabled={
              loading ||
              quantity < 1 ||
              quantity > holding.quantity
            }
            className="flex-1 bg-red-600 text-white rounded-lg py-2"
          >
            {loading
              ? "Processing..."
              : "Confirm Sell"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SellModal;