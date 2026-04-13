function KPICard({ title, value, change, color }) {
  return (
    <div className={`bg-white rounded-xl shadow-md p-6 border-l-4 ${color}`}>
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
      <p className="text-sm mt-2 text-green-500">
        {change} from last week
      </p>
    </div>
  )
}

export default KPICard