function UsersTable({
  users,
  onSuspend,
  onActivate,
  onBan,
  onUnban,
  onDelete,
}) {
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-700";

      case "suspended":
        return "bg-yellow-100 text-yellow-700";

      case "banned":
        return "bg-red-100 text-red-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-blue-600 to-blue-700">
              <th className="px-6 py-5 text-left text-sm font-semibold uppercase tracking-wider text-white">
                User
              </th>
              <th className="px-6 py-5 text-left text-sm font-semibold uppercase tracking-wider text-white">
                Email
              </th>
              <th className="px-6 py-5 text-left text-sm font-semibold uppercase tracking-wider text-white">
                Role
              </th>
              <th className="px-6 py-5 text-left text-sm font-semibold uppercase tracking-wider text-white">
                Status
              </th>
              <th className="px-6 py-5 text-left text-sm font-semibold uppercase tracking-wider text-white">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user) => (
              <tr
                key={user._id}
                className="border-b border-slate-100 hover:bg-blue-50 transition-all duration-300"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="h-11 w-11 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center font-bold text-white">
                      {user.fullName?.charAt(0)?.toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800">
                        {user.fullName}
                      </h4>
                      <p className="text-xs text-slate-500">
                        #{user._id?.slice(-6)}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-slate-600">
                  {user.email}
                </td>
                <td className="px-6 py-5">
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${getStatusStyle(
                      user.status
                    )}`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => onSuspend(user._id)}
                      className="rounded-xl bg-yellow-100 px-3 py-2 text-sm font-medium text-yellow-700 hover:bg-yellow-500 hover:text-white transition-all"
                    >
                      Suspend
                    </button>
                    <button
                      onClick={() => onActivate(user._id)}
                      className="rounded-xl bg-green-100 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-500 hover:text-white transition-all"
                    >
                      Activate
                    </button>
                    <button
                      onClick={() => onBan(user._id)}
                      className="rounded-xl bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-500 hover:text-white transition-all"
                    >
                      Ban
                    </button>
                    <button
                      onClick={() => onUnban(user._id)}
                      className="rounded-xl bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-600 hover:text-white transition-all"
                    >
                      Unban
                    </button>
                    <button
                      onClick={() => onDelete(user._id)}
                      className="rounded-xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-red-600 hover:text-white transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {users?.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="py-20 text-center text-slate-500"
                >
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UsersTable;










