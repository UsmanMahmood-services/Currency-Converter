import { useState } from "react";
import Input from "./components/Input";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import "./App.css";

function App() {
  const [currency, setCurrency] = useState({
    from: "usd",
    to: "pkr",
    amount: "",     // keep as string while typing
    converted: "",  // store converted as string for display
  });

  const { data: currencyInfo, loading } = useCurrencyInfo(currency.from);
  const currencyOptions = Object.keys(currencyInfo || {});

  const convert = () => {
    const amt = parseFloat(String(currency.amount).replace(",", "."));
    if (!isFinite(amt) || amt === 0) {
      setCurrency((prev) => ({ ...prev, converted: "" }));
      return;
    }

    if (currencyInfo && currencyInfo[currency.to]) {
      const result = (amt * currencyInfo[currency.to]).toFixed(2);
      setCurrency((prev) => ({ ...prev, converted: result }));
    } else {
      setCurrency((prev) => ({ ...prev, converted: "" }));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xl font-semibold">
        Fetching latest rates...
      </div>
    );
  }

  return (
    <div
  className="w-full h-screen flex flex-col justify-center items-center bg-cover bg-center text-white"
  style={{
    backgroundImage:
      "url('https://media.istockphoto.com/id/579259240/photo/business-graph.jpg?s=612x612&w=0&k=20&c=vvdgFaIt_ODrBIFNSucLt4Qc20vtnonItL1wo1WMIOs=')",
  }}
>

      <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl w-full max-w-md shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">
          Currency Converter
        </h1>

        <Input
          label="From"
          amount={currency.amount}
          onAmountChange={(val) =>
            setCurrency((prev) => ({ ...prev, amount: val }))
          }
          onCurrencyChange={(val) =>
            setCurrency((prev) => ({ ...prev, from: val }))
          }
          currencyOptions={currencyOptions}
          selectCurrency={currency.from}
        />

        <div className="text-center my-4" />

        <Input
          label="To"
          amount={currency.converted}
          onCurrencyChange={(val) =>
            setCurrency((prev) => ({ ...prev, to: val }))
          }
          currencyOptions={currencyOptions}
          selectCurrency={currency.to}
          amountDisable
        />

        <button
          onClick={convert}
          className="w-full mt-6 bg-blue-700 hover:bg-blue-800 py-2 rounded-lg font-semibold transition"
        >
          Convert
        </button>
      </div>
    </div>
  );
}

export default App;
