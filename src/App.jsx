import { useState, useCallback, useMemo } from 'react'
import InputBox from './components/inputBox'
import useCurrencyInfo from './hooks/useCurrencyinfo'
import './App.css'

function App() {
  const [amount, setAmount] = useState(1)
  const [from, setFrom] = useState("USD")
  const [to, setTo] = useState("INR")

  const { data: currencyInfo, loading, error } = useCurrencyInfo()

  const currencyOptions = currencyInfo?.rates ? Object.keys(currencyInfo.rates) : []

  const convertedAmount = useMemo(() => {
    if (currencyInfo?.rates && currencyInfo.rates[from] && currencyInfo.rates[to]) {
      // If converting from USD, direct conversion
      if (from === "USD") {
        return amount * currencyInfo.rates[to]
      }
      // If converting from other currency, use cross-rate calculation
      // amount_in_from * (USD_to_to_rate / USD_to_from_rate)
      return amount * (currencyInfo.rates[to] / currencyInfo.rates[from])
    }
    return 0
  }, [amount, from, to, currencyInfo])

  const swap = () => {
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
  }

  const convert = useCallback(() => {
    // This function can be used for manual conversion if needed
    console.log('Manual conversion triggered')
  }, [])

  return (
    <div
  className="w-full h-screen flex flex-col items-center justify-center p-4 bg-cover bg-center"
  style={{ backgroundImage: "url('/myphoto.jpg')" }}
>
      <div className="w-full max-w-md mx-auto border border-gray-300 rounded-lg p-6 bg-white/90 backdrop-blur-sm shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Currency Converter
        </h1>


        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            Error: {error}
          </div>
        )}

        <form onSubmit={(e) => {
          e.preventDefault()
          convert()
        }}>
          <div className="w-full mb-4">
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={currencyOptions}
              onCurrencyChange={(currency) => setFrom(currency)}
              selectCurrency={from}
              onAmountChange={(amount) => setAmount(amount)}
            />
          </div>

          <div className="relative w-full h-0.5 mb-4">
            <button
              type="button"
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-3 py-1 hover:bg-blue-700 transition-colors duration-200"
              onClick={swap}
              disabled={loading}
            >
              Swap
            </button>
          </div>

          <div className="w-full mb-4">
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOptions={currencyOptions}
              onCurrencyChange={(currency) => setTo(currency)}
              selectCurrency={to}
              amountDisable
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? 'Converting...' : 'Convert Currency'}
          </button>
        </form>

        {currencyInfo?.date && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-center text-sm text-gray-600 mb-2">
              Last updated: {new Date(currencyInfo.date).toLocaleDateString()}
            </p>
            <p className="text-center text-sm text-gray-700 font-medium">
              1 {from.toUpperCase()} = {(currencyInfo.rates[to] || 0).toFixed(4)} {to.toUpperCase()}
            </p>
          </div>
        )}

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Real-time exchange rates powered by ExchangeRate-API</p>
          <div className="mt-2 flex justify-center space-x-2 flex-wrap gap-2">
            <button
              onClick={() => { setFrom("USD"); setTo("EUR") }}
              className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-xs transition-colors"
            >
              USD → EUR
            </button>
            <button
              onClick={() => { setFrom("USD"); setTo("GBP") }}
              className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-xs transition-colors"
            >
              USD → GBP
            </button>
            <button
              onClick={() => { setFrom("USD"); setTo("JPY") }}
              className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-xs transition-colors"
            >
              USD → JPY
            </button>
            <button
              onClick={() => { setFrom("USD"); setTo("INR") }}
              className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-xs transition-colors"
            >
              USD → INR
            </button>
            <button
              onClick={() => { setFrom("USD"); setTo("NPR") }}
              className="px-3 py-1 bg-blue-200 hover:bg-blue-300 rounded text-xs transition-colors font-medium"
            >
              USD → NPR
            </button>
            <button
              onClick={() => { setFrom("NPR"); setTo("USD") }}
              className="px-3 py-1 bg-green-200 hover:bg-green-300 rounded text-xs transition-colors font-medium"
            >
              NPR → USD
            </button>
            <button
              onClick={() => { setFrom("NPR"); setTo("INR") }}
              className="px-3 py-1 bg-green-200 hover:bg-green-300 rounded text-xs transition-colors font-medium"
            >
              NPR → INR
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
