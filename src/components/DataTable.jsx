import { useState } from 'react'

const initialData = [
  { id: 1, name: "Alice Johnson", email: "alice@gmail.com", status: "Active", revenue: "$1,200" },
  { id: 2, name: "Bob Smith", email: "bob@gmail.com", status: "Inactive", revenue: "$800" },
  { id: 3, name: "Charlie Brown", email: "charlie@gmail.com", status: "Active", revenue: "$2,100" },
  { id: 4, name: "Diana Prince", email: "diana@gmail.com", status: "Active", revenue: "$3,400" },
  { id: 5, name: "Edward Norton", email: "edward@gmail.com", status: "Inactive", revenue: "$600" },
  { id: 6, name: "Fiona Green", email: "fiona@gmail.com", status: "Active", revenue: "$1,800" },
  { id: 7, name: "George Miller", email: "george@gmail.com", status: "Active", revenue: "$900" },
  { id: 8, name: "Hannah White", email: "hannah@gmail.com", status: "Inactive", revenue: "$400" },
]

function DataTable() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")

  const filteredData = initialData
    .filter(user => filter === "All" ? true : user.status === filter)
    .filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Users Table 👥</h2>

      {/* Search & Filter */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by name or email..."
          className="border rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-gray-600 font-semibold">#</th>
              <th className="px-4 py-3 text-gray-600 font-semibold">Name</th>
              <th className="px-4 py-3 text-gray-600 font-semibold">Email</th>
              <th className="px-4 py-3 text-gray-600 font-semibold">Status</th>
              <th className="px-4 py-3 text-gray-600 font-semibold">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((user) => (
              <tr key={user.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-600">{user.id}</td>
                <td className="px-4 py-3 font-medium text-gray-800">{user.name}</td>
                <td className="px-4 py-3 text-gray-600">{user.email}</td>
                <td className="px-4 py-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    user.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-800">{user.revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredData.length === 0 && (
          <p className="text-center text-gray-500 py-6">No results found!</p>
        )}
      </div>
    </div>
  )
}

export default DataTable