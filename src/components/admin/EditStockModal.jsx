function RecentUsersTable({
  users = [],
}) {
  return (
    <div className="bg-slate-900 rounded-2xl overflow-hidden">

      <div className="p-6 border-b border-slate-800">

        <h2 className="text-xl font-semibold text-white">
          Recent Users
        </h2>

      </div>

      <table className="w-full">

        <thead className="bg-slate-800">

          <tr>

            <th className="p-4 text-left text-slate-300">
              Name
            </th>

            <th className="p-4 text-left text-slate-300">
              Email
            </th>

            <th className="p-4 text-left text-slate-300">
              Role
            </th>

            <th className="p-4 text-left text-slate-300">
              Status
            </th>

          </tr>

        </thead>

        <tbody>

          {users.length > 0 ? (
            users.map((user) => (
              <tr
                key={user._id}
                className="border-t border-slate-800"
              >

                <td className="p-4 text-white">
                  {user.fullName}
                </td>

                <td className="p-4 text-slate-300">
                  {user.email}
                </td>

                <td className="p-4">

                  <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs">

                    {user.role}

                  </span>

                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-xs text-white ${
                      user.status === "active"
                        ? "bg-green-600"
                        : user.status === "suspended"
                        ? "bg-yellow-600"
                        : "bg-red-600"
                    }`}
                  >
                    {user.status}
                  </span>

                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                className="p-6 text-center text-slate-400"
              >
                No users found
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default RecentUsersTable;  




