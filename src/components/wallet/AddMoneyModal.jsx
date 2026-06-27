import { useState } from "react";

import {
  createPaymentOrder,
  verifyPayment,
} from "../../services/paymentService";

function AddMoneyModal({
  isOpen,
  onClose,
  onSuccess,
}) {
  const [amount, setAmount] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  if (!isOpen) return null;

  const handleAddMoney = async () => {
    try {
      if (!amount || amount < 1) {
        return alert(
          "Enter valid amount"
        );
      }

      setLoading(true);

      const orderResponse =
        await createPaymentOrder(
          Number(amount)
        );

      const order =
        orderResponse.data;

      const options = {
        key: import.meta.env
          .VITE_RAZORPAY_KEY_ID,

        amount: order.amount,

        currency:
          order.currency,

        name: "TradeHub",

        description:
          "Wallet Recharge",

        order_id: order.id,

        handler: async (
          response
        ) => {
          try {
            await verifyPayment({
              razorpay_order_id:
                response.razorpay_order_id,

              razorpay_payment_id:
                response.razorpay_payment_id,

              razorpay_signature:
                response.razorpay_signature,

              amount:
                Number(amount),
            });

            onSuccess?.();

            onClose();

            setAmount("");
          } catch (error) {
            console.error(
              error
            );
          }
        },

        theme: {
          color: "#2563eb",
        },
      };

      const razorpay =
        new window.Razorpay(
          options
        );

      razorpay.open();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold text-white mb-4">
          Add Money
        </h2>

        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) =>
            setAmount(
              e.target.value
            )
          }
          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white mb-4"
        />

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-slate-700 text-white"
          >
            Cancel
          </button>

          <button
            onClick={
              handleAddMoney
            }
            disabled={loading}
            className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white"
          >
            {loading
              ? "Processing..."
              : "Add Money"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddMoneyModal;