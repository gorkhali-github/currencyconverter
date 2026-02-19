# Currency Converter App

A modern, responsive currency converter built with React, Vite, and Tailwind CSS. Convert between different currencies with real-time exchange rates.

## Features

- **Real-time Exchange Rates**: Fetches live currency data from ExchangeRate-API
- **Intuitive Interface**: Clean, modern UI with gradient background
- **Currency Swap**: Easily swap between "from" and "to" currencies
- **Cross-Currency Conversion**: Convert between any two currencies (not just from USD)
- **Exchange Rate Display**: Shows current exchange rate (1 USD = X.XXXX EUR)
- **Quick Currency Pairs**: Pre-set buttons for popular conversions (USD→EUR, USD→GBP, USD→JPY, USD→INR, USD→NPR, NPR→USD, NPR→INR)
- **Responsive Design**: Works on desktop and mobile devices
- **Loading States**: Shows loading indicator while fetching data
- **Error Handling**: Displays error messages if API fails

## Technologies Used

- **React 19**: Latest React with hooks
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **ExchangeRate-API**: Free currency exchange rate API

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd currencyconverter
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5174](http://localhost:5174) in your browser

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Usage

1. **Enter Amount**: Type the amount you want to convert in the "From" field
2. **Select Currencies**: Choose your source and target currencies from the dropdowns
3. **View Result**: The converted amount appears automatically in the "To" field
4. **Swap Currencies**: Click the "Swap" button to reverse the conversion
5. **Quick Conversions**: Use the preset buttons for common currency pairs

## API

The app uses the [ExchangeRate-API](https://exchangerate-api.com/) which provides:
- 160+ currencies
- Free tier with reasonable rate limits
- Real-time exchange rates
- Historical data (not used in this app)

## Project Structure

```
src/
├── components/
│   └── inputBox.jsx          # Reusable input component
├── hooks/
│   └── useCurrencyinfo.js    # Custom hook for API calls
├── App.jsx                   # Main application component
├── App.css                   # Global styles
└── main.jsx                  # Application entry point
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
