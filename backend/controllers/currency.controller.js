const pool = require("../config/db");

// GET /rate?from=USD&to=INR
exports.exchangeRate = async (req, res) => {
  const { from, to } = req.query;

  try {
    const result = await pool.query(
      "SELECT rate FROM exchange_rates WHERE from_currency=$1 AND to_currency=$2",
      [from, to]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Rate not found" });
    }

    res.json({
      fromCurrency: from,
      toCurrency: to,
      rate: result.rows[0].rate
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// GET /convert?from=USD&to=INR&amount=100
exports.convertCurrency = async (req, res) => {
  const { from, to, amount } = req.query;

  try {
    const result = await pool.query(
      "SELECT rate FROM exchange_rates WHERE from_currency=$1 AND to_currency=$2",
      [from, to]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Rate not found" });
    }

    const rate = result.rows[0].rate;
    const convertedAmount = amount * rate;

    res.json({
      fromCurrency: from,
      toCurrency: to,
      amount: Number(amount),
      rate,
      convertedAmount
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
