import { useState } from "react";

function App() {
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("USD");
  const [amount, setAmount] = useState(25);
  const [out, setOut] = useState(null);

  const handleConvert = () => {
    fetch(`https://v6.exchangerate-api.com/v6/d16245a50fb4a1ea8868875d/pair/${from}/${to}/${amount}`)
      .then((res) => res.json())
      .then((data) => setOut(data)
      )
      
      .catch((err) => console.error("Ошибка загрузки:", err));
      
  };

  return (
    <div className="body">
      <div className="converter">
        <h1>Конвертер валют</h1>

        <div className="field">
          <label htmlFor="from">Из валюты:</label>
          <select onChange={(e) => setFrom(e.target.value)} id="from" value={from}>
            <option value="USD">USD - Доллар США</option>
            <option value="EUR">EUR - Евро</option>
            <option value="RUB">RUB - Рубль</option>
            <option value="GBP">GBP - Британский фунт</option>
            <option value="JPY">JPY - Японская иена</option>
            <option value="CHF">CHF - Швейцарский франк</option>
            <option value="CAD">CAD - Канадский доллар</option>
            <option value="AUD">AUD - Австралийский доллар</option>
            <option value="NZD">NZD - Новозеландский доллар</option>
            <option value="CNY">CNY - Китайский юань</option>
            <option value="UAH">UAH - Украинская гривна</option>
            <option value="BYN">BYN - Белорусский рубль</option>
            <option value="HKD">HKD - Гонконгский доллар</option>
            <option value="SGD">SGD - Сингапурский доллар</option>
            <option value="PLN">PLN - Польский злотый</option>
            <option value="CZK">CZK - Чешская крона</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="to">В валюту:</label>
          <select onChange={(e) => setTo(e.target.value)} id="to" value={to}>
            <option value="USD">USD - Доллар США</option>
            <option value="EUR">EUR - Евро</option>
            <option value="RUB">RUB - Рубль</option>
            <option value="GBP">GBP - Британский фунт</option>
            <option value="JPY">JPY - Японская иена</option>
            <option value="CHF">CHF - Швейцарский франк</option>
            <option value="CAD">CAD - Канадский доллар</option>
            <option value="AUD">AUD - Австралийский доллар</option>
            <option value="NZD">NZD - Новозеландский доллар</option>
            <option value="CNY">CNY - Китайский юань</option>
            <option value="UAH">UAH - Украинская гривна</option>
            <option value="BYN">BYN - Белорусский рубль</option>
            <option value="HKD">HKD - Гонконгский доллар</option>
            <option value="SGD">SGD - Сингапурский доллар</option>
            <option value="PLN">PLN - Польский злотый</option>
            <option value="CZK">CZK - Чешская крона</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="amount">Сумма:</label>
          <input
            min={0}
            max={9999999}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            type="number"
            id="amount"
            placeholder="Введите сумму"
          />
        </div>

        <button onClick={handleConvert}>Рассчитать</button>

        <div className="result">
          {out ? Number(out.conversion_result).toFixed(2) : "0.00"}
        </div>
      </div>
    </div>
  );
}

export default App;
