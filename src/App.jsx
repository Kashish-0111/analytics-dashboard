import { useState } from 'react'

import './App.css'

import KPICard from './components/KPICards'


import LineChartComponent from './components/LineChart'
import Navbar from './components/NavBar'
import BarChartComponent from './components/BarChart'
import DataTable from './components/DataTable'
import CryptoTable from './components/CryptoTable'

function App() {
  const kpiData = [
    { title: "Total Users", value: "24,521", change: "+12%", color: "border-blue-500" },
    { title: "Revenue", value: "$45,231", change: "+8%", color: "border-green-500" },
    { title: "Active Sessions", value: "1,429", change: "+3%", color: "border-purple-500" },
    { title: "Bounce Rate", value: "24%", change: "-2%", color: "border-red-500" },
  ]

  return (
     <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="p-4 md:p-6 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {kpiData.map((kpi, index) => (
            <KPICard key={index} {...kpi} />
          ))}
        </div>

        {/* Charts */}
        <div className="flex flex-col gap-6 mb-6">
          <LineChartComponent />
          <BarChartComponent />
        </div>
      <div className=" flex flex-col gap-6 mb-6">
         <DataTable />
         <CryptoTable />
      </div>
      
      </div>
    </div>
  )
}

export default App