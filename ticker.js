/* Trueward Recovery — live market ticker (draft, NOT yet applied).
   Fetches real prices from the CoinGecko free public API (no key).
   Prices are shown ONLY from a successful live fetch, with a visible
   LIVE label and fetch time. If the fetch fails, the page shows
   "Market data unavailable" — never hardcoded or stale numbers.
   Refreshes every 60 seconds. No data is collected or sent anywhere. */
(function () {
  "use strict";

  var API_URL =
    "https://api.coingecko.com/api/v3/simple/price" +
    "?ids=bitcoin,ethereum,ripple,solana,binancecoin" +
    "&vs_currencies=usd&include_24hr_change=true";

  var COINS = [
    { id: "bitcoin", name: "Bitcoin", sym: "BTC" },
    { id: "ethereum", name: "Ethereum", sym: "ETH" },
    { id: "ripple", name: "XRP", sym: "XRP" },
    { id: "solana", name: "Solana", sym: "SOL" },
    { id: "binancecoin", name: "BNB", sym: "BNB" }
  ];

  var REFRESH_MS = 60000;

  function formatPrice(value) {
    var decimals = value < 1 ? 4 : 2;
    return value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function formatChange(value) {
    var arrow = value >= 0 ? "\u25B2" : "\u25BC";
    var sign = value >= 0 ? "+" : "";
    return arrow + " " + sign + value.toFixed(2) + "%";
  }

  function timeNow() {
    return new Date().toLocaleTimeString("en-US", { hour12: false });
  }

  function renderTicker(data) {
    var items = document.getElementById("ticker-items");
    if (!items) return;
    var html = "";
    for (var i = 0; i < COINS.length; i++) {
      var coin = COINS[i];
      var entry = data[coin.id];
      if (!entry || typeof entry.usd !== "number") continue;
      var change = typeof entry.usd_24h_change === "number" ? entry.usd_24h_change : 0;
      var dir = change >= 0 ? "up" : "down";
      html +=
        '<span class="ticker-item">' +
        '<span class="sym">' + coin.sym + "</span>" +
        '<span class="price">' + formatPrice(entry.usd) + "</span>" +
        '<span class="chg ' + dir + '">' + formatChange(change) + "</span>" +
        "</span>";
    }
    items.innerHTML = html || '<span class="ticker-unavailable">Market data unavailable.</span>';
  }

  function renderSnapshot(data) {
    var grid = document.getElementById("market-grid");
    if (!grid) return;
    var html = "";
    for (var i = 0; i < COINS.length; i++) {
      var coin = COINS[i];
      var entry = data[coin.id];
      if (!entry || typeof entry.usd !== "number") continue;
      var change = typeof entry.usd_24h_change === "number" ? entry.usd_24h_change : 0;
      var dir = change >= 0 ? "up" : "down";
      html +=
        '<article class="market-card">' +
        '<p class="market-coin"><span class="coin-name">' + coin.name + '</span><span class="coin-sym">' + coin.sym + "</span></p>" +
        '<p class="market-price">' + formatPrice(entry.usd) + "</p>" +
        '<p class="market-change ' + dir + '">24h ' + formatChange(change) + "</p>" +
        "</article>";
    }
    grid.innerHTML = html || '<p class="market-empty">Market data unavailable.</p>';
  }

  function renderUnavailable() {
    var items = document.getElementById("ticker-items");
    if (items) {
      items.innerHTML = '<span class="ticker-unavailable">Market data unavailable.</span>';
    }
    var grid = document.getElementById("market-grid");
    if (grid) {
      grid.innerHTML = '<p class="market-empty">Market data unavailable.</p>';
    }
    var updated = document.getElementById("ticker-updated");
    if (updated) updated.textContent = "";
    var marketUpdated = document.getElementById("market-updated");
    if (marketUpdated) marketUpdated.textContent = "";
  }

  function stampTime() {
    var stamp = "Updated " + timeNow();
    var updated = document.getElementById("ticker-updated");
    if (updated) updated.textContent = stamp;
    var marketUpdated = document.getElementById("market-updated");
    if (marketUpdated) marketUpdated.textContent = stamp;
  }

  function fetchPrices() {
    var controller = new AbortController();
    var timeout = setTimeout(function () {
      controller.abort();
    }, 10000);
    fetch(API_URL, { signal: controller.signal })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (data) {
        clearTimeout(timeout);
        if (!data || typeof data !== "object") throw new Error("Bad response");
        renderTicker(data);
        renderSnapshot(data);
        stampTime();
      })
      .catch(function () {
        clearTimeout(timeout);
        renderUnavailable();
      });
  }

  fetchPrices();
  setInterval(fetchPrices, REFRESH_MS);
})();
