function StatCard({ title, value }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
      <p className="text-sm text-slate-600">
        {title}
      </p>

      <h3 className="text-2xl font-bold text-slate-900 mt-3">
        {value}
      </h3>
    </div>
  );
}

export default StatCard;