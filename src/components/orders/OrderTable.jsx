function OrderTable({ orders = [] }) {
  if (orders.length === 0) {
    return (
      <div className="hidden lg:flex items-center justify-center h-40 bg-slate-900 border border-slate-800 rounded-2xl">
        <p className="text-slate-400">
          No orders found
        </p>
      </div>
    );
  }

  return (
    <div className="hidden lg:block bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-800">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Stock
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Type
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Quantity
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Price
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Total
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Status
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Date
              </th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order._id}
                className="border-t border-slate-800 hover:bg-slate-800/40 transition"
              >
                <td className="px-6 py-4">
                  <div>
                    <h4 className="font-semibold text-white">
                      {order.stock?.symbol}
                    </h4>

                    <p className="text-sm text-slate-400">
                      {order.stock?.companyName}
                    </p>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.type === "BUY"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {order.type}
                  </span>
                </td>

                <td className="px-6 py-4 text-white">
                  {order.quantity}
                </td>

                <td className="px-6 py-4 text-white">
                  ₹{order.price.toLocaleString()}
                </td>

                <td className="px-6 py-4 font-medium text-white">
                  ₹{order.totalAmount.toLocaleString()}
                </td>

                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400">
                    {order.status}
                  </span>
                </td>

                <td className="px-6 py-4 text-slate-400">
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrderTable;