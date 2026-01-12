async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("result");

  // API publik (contoh)
  const apiKey = "06ad59904143e7180f53c5d99fab90b4";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    result.innerHTML = "Loading... ⏳";

    const response = await fetch(url);

    // jika response gagal
    if (!response.ok) {
      throw new Error("Kota tidak ditemukan");
    }

    const data = await response.json();

    result.innerHTML = `
      <p><strong>Kota:</strong> ${data.name}</p>
      <p><strong>Suhu:</strong> ${data.main.temp} °C</p>
      <p><strong>Cuaca:</strong> ${data.weather[0].description}</p>
      <p><strong>Speed:</strong> ${data.wind.speed}</p>
    `;
  } catch (error) {
    result.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}
