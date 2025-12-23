const baseUrl = ''; // same origin (Express serves frontend)

// helper to call API
async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

// convertCurrency()
document.getElementById('convertBtn').addEventListener('click', async () => {
  const from = document.getElementById('fromCurrency').value;
  const to = document.getElementById('toCurrency').value;
  const amount = document.getElementById('amount').value;
  const out = document.getElementById('convertResult');

  if (!amount) {
    out.textContent = 'Please enter an amount.';
    return;
  }

  try {
    const data = await getJson(
      `${baseUrl}/convert?from=${from}&to=${to}&amount=${amount}`
    );
    out.textContent =
      `${data.amount} ${data.fromCurrency} = ` +
      `${data.convertedAmount.toFixed(2)} ${data.toCurrency} ` +
      `(rate: ${data.rate})`;
  } catch (e) {
    out.textContent = e.message;
  }
});

// exchangeRate()
document.getElementById('rateBtn').addEventListener('click', async () => {
  const from = document.getElementById('rateFrom').value;
  const to = document.getElementById('rateTo').value;
  const out = document.getElementById('rateResult');

  try {
    const data = await getJson(`${baseUrl}/rate?from=${from}&to=${to}`);
    out.textContent = `1 ${data.fromCurrency} = ${data.rate} ${data.toCurrency}`;
  } catch (e) {
    out.textContent = e.message;
  }
});
