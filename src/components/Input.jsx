function Input({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
}) {
  return (
    <div className="bg-white/30 backdrop-blur-sm p-3 rounded-lg flex justify-between items-center">
      <div className="flex flex-col w-1/2">
        <label className="text-gray-800 font-semibold mb-1">{label}</label>
        <input
          type="text"
          inputMode="decimal"
          pattern="[0-9]*[.,]?[0-9]*"
          className={
            "border border-gray-300 rounded-md p-2 outline-none focus:border-blue-500 " +
            " [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [appearance:textfield]"
          }
          placeholder="Amount"
          disabled={amountDisable}
          value={amount ?? ""}
          onChange={(e) => onAmountChange && onAmountChange(e.target.value)}
        />
      </div>

      <div className="flex flex-col w-1/3">
        <label className="text-gray-800 font-semibold mb-1">Currency</label>
        <select
          className="border text-black border-gray-300 rounded-md p-2 outline-none focus:border-blue-500"
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
        >
          {currencyOptions.length > 0 ? (
            currencyOptions.map((currency) => (
              <option key={currency} value={currency}>
                {currency.toUpperCase()}
              </option>
            ))
          ) : (
            <option>Loading...</option>
          )}
        </select>
      </div>
    </div>
  );
}

export default Input;
