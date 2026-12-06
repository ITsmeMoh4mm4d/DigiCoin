const BASE_URL = `https://api.coingecko.com/api/v3/`;
const API_KEY = `x_cg_demo_api_key=CG-tkkPvGwxjyCqkxyoUD7BspSC`;

const getUrl = (page, currency) => {
  return `${BASE_URL}coins/markets?vs_currency=${currency}&per_page=20&page=${page}&${API_KEY}`;
};
const searchHandler = (query) => `${BASE_URL}search?query=${query}&${API_KEY}`;
const chartHandler = (id, currency) =>
  `${BASE_URL}coins/${id}/market_chart?vs_currency=${currency}&days=7&${API_KEY}`;

const currencySignHandler = (currency) => {
  switch (currency) {
    case "usd":
      return "$";
    case "eur":
      return "£";
    case "jpy":
      return "¥";
  }
};

export { getUrl, currencySignHandler, searchHandler, chartHandler };
