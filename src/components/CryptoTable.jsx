import { useState, useEffect } from 'react'
import axios from 'axios'

function CryptoTable() {
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const response = await axios.get(
          "https://api.coingecko.com/api/v3/coins/markets",
          {
            params: {
              vs_currency: "usd",
              order: "market_cap_desc",
              per_page: 10,
              page: 1,
            }
          }
        )
        setCoins(response.data)
        setLoading(false)
      } catch (err) {
        console.log("Error:", err.message)
        setLoading(false)
      }
    }

    fetchCoins()
  }, [])

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return (
    <div className="bg-white rounded-xl shadow-md p-6 text-center">
      <p className="text-gray-500">Loading crypto data... ⏳</p>
    </div>
  )

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Live Crypto Prices 🪙
      </h2>

      <input
        type="text"
        placeholder="Search coin..."
        className="border rounded-lg px-4 py-2 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-gray-600 font-semibold">Coin</th>
              <th className="px-4 py-3 text-gray-600 font-semibold">Price</th>
              <th className="px-4 py-3 text-gray-600 font-semibold">24h Change</th>
              <th className="px-4 py-3 text-gray-600 font-semibold">Market Cap</th>
            </tr>
          </thead>
          <tbody>
            {filteredCoins.map((coin) => (
              <tr key={coin.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <img src={coin.image} alt={coin.name} className="w-6 h-6" />
                    <span className="font-medium text-gray-800">{coin.name}</span>
                    <span className="text-gray-400 text-xs uppercase">{coin.symbol}</span>
                  </div>
                </td>
                <td className="px-4 py-3 font-medium text-gray-800">
                  ${coin.current_price.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <span className={`font-semibold ${
                    coin.price_change_percentage_24h > 0
                      ? "text-green-500"
                      : "text-red-500"
                  }`}>
                    {coin.price_change_percentage_24h?.toFixed(2)}%
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">
                  ${(coin.market_cap / 1e9).toFixed(2)}B
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CryptoTable