function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-2xl">📊</span>
        <h1 className="text-xl font-bold text-gray-800">AnalyticsPro</h1>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-gray-500 text-sm hidden md:block">
          Welcome 👋
        </span>
        <div className="w-9 h-9 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
          U
        </div>
      </div>
    </nav>
  )
}

export default Navbar