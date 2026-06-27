import { useEffect, useState } from "react";

import orderService from "../services/orderService";

import OrderStats from "../components/orders/OrderStats";
import OrderTable from "../components/orders/OrderTable";
import OrderCard from "../components/orders/OrderCard";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const response =
        await orderService.getOrders();

      setOrders(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to fetch orders"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-slate-500 text-lg">
          Loading Orders...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <p className="text-red-600">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}

      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Orders
        </h1>

        <p className="text-slate-600 mt-2">
          Track all your buy and sell transactions.
        </p>
      </div>

      {/* Stats */}

      <OrderStats orders={orders} />

      {/* Empty State */}

      {orders.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900">
            No Orders Found
          </h3>

          <p className="text-slate-600 mt-2">
            Start trading stocks to see your
            order history.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}

          <OrderTable orders={orders} />

          {/* Mobile Cards */}

          <div className="grid gap-4 lg:hidden">
            {orders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Orders;