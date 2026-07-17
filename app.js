// Weather lookup logic.
//
// This file is intentionally clean: no deliberate bugs, no latency tricks,
// no AI, no chatbot, no network calls. The whole app reads from the static
// WEATHER_DATA array in data.js and renders a result card.

const cityInput = document.getElementById("city-input");
const status    = document.getElementById("status");
const result    = document.getElementById("result");
const cityIndex = document.getElementById("city-index");


function findCity(query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return null;
  return WEATHER_DATA.find((row) => row.city.toLowerCase() === needle) || null;
}


function renderResult(row) {
  result.hidden = false;
  result.innerHTML = `
    <h2 class="result-city">${row.city}</h2>
    <p class="result-temp">${row.temperatureC}&deg;C</p>
    <p class="result-conditions">${row.conditions}</p>
    <dl class="result-details">
      <div><dt>Wind</dt><dd>${row.windKph} kph</dd></div>
      <div><dt>Humidity</dt><dd>${row.humidity}%</dd></div>
    </dl>
  `;
}


function clearResult() {
  result.hidden = true;
  result.innerHTML = "";
}


function handleLookup() {
  const query = cityInput.value;
  if (!query.trim()) {
    status.textContent = "";
    clearResult();
    return;
  }

  const row = findCity(query);
  if (row) {
    status.textContent = `Showing weather for ${row.city}.`;
    renderResult(row);
  } else {
    status.textContent = `No data for "${query.trim()}". Try one of the cities listed below.`;
    clearResult();
  }
}


function renderCityIndex() {
  const names = WEATHER_DATA.map((row) => row.city).sort();
  cityIndex.innerHTML =
    `<h3>Available cities</h3>` +
    `<ul>${names.map((name) => `<li>${name}</li>`).join("")}</ul>`;
}


cityInput.addEventListener("input", handleLookup);
renderCityIndex();
