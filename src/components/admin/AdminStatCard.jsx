function AdminStatCard({
  title,
  value,
  icon,
}) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-cyan-500 transition-all">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-400 text-sm">
            {title}
          </p>

          <h2 className="text-white text-3xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div>
          {icon}
        </div>
      </div>
    </div>
  );
}

export default AdminStatCard;