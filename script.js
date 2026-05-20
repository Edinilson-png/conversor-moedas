
const convertbutton = document.querySelector(".convert-button")
const currencyselect = document.querySelector(".currency-select")

function convertValue() {

  const inputCurrencyvalue = (document.querySelector("#input-currency").value);
  const currencyvaluetoconvert = document.querySelector(".currency-value-to-converter");
  const currencyvaluetoconverted = document.querySelector(".currency-value");

  console.log(currencyselect.value)
  const dolartoday = 5.2;
  const eurotoday = 6.2;


  if (currencyselect.value == "dolar") {
    currencyvaluetoconverted.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(inputCurrencyvalue / dolartoday);
  }

  if (currencyselect.value == "euro") {
    currencyvaluetoconverted.innerHTML = new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR"
    }).format(inputCurrencyvalue / eurotoday);
  }

  currencyvaluetoconvert.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(inputCurrencyvalue);
}

function changeCurrency() {
  const currencyName = document.getElementById("currecy-name");
  const currencyImage = document.querySelector(".currency-png");

  if (currencyselect.value == "dolar") {
    currencyName.innerHTML = "Dólar americano";
    currencyImage.src="Dolar.png"
  }
  
  if (currencyselect.value == "euro") {
    currencyName.innerHTML = "Euro";
    currencyImage.src="euro.png";
  }
}

currencyselect.addEventListener("change", changeCurrency);
convertbutton.addEventListener("click", convertValue);