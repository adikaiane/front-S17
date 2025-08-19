// Função para buscar com FETCH
async function fetchWeather(city) {
  const apiKey = '8106d2da414d97596a7877a1c36ea7f4'; // coloque sua chave da API aqui
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Cidade não encontrada ou erro na API');
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    displayError(error.message);
  }
}

// Função para buscar com AXIOS
async function axiosWeather(city) {
  const apiKey = '8106d2da414d97596a7877a1c36ea7f4'; // coloque sua chave da API aqui
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

  try {
    const response = await axios.get(url);
    displayWeather(response.data);
  } catch (error) {
    if (error.response) {
      displayError('Erro: ' + (error.response.data.message || 'Cidade não encontrada ou erro na API'));
    } else {
      displayError(error.message);
    }
  }
}

// Função para mostrar os dados do clima
function displayWeather(data) {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = `
    <h2>Clima em ${data.name}</h2>
    <p>🌡️ Temperatura: ${data.main.temp}°C</p>
    <p>🤗 Sensação térmica: ${data.main.feels_like}°C</p>
    <p>☁️ Descrição: ${data.weather[0].description}</p>
    <p>💧 Umidade: ${data.main.humidity}%</p>
    <p>📊 Pressão: ${data.main.pressure} hPa</p>
    <p>💨 Vento: ${data.wind.speed} m/s</p>
  `;
  document.getElementById('error').innerHTML = ''; // limpa erros
}

// Função para mostrar erro
function displayError(message) {
  const errorDiv = document.getElementById('error');
  errorDiv.innerHTML = `<p>Erro: ${message}</p>`;
  document.getElementById('result').innerHTML = ''; // limpa resultados
}

// Função principal que decide qual método usar
function getWeather() {
  const city = document.getElementById('city').value;
  const method = document.getElementById('method').value;

  if (!city) {
    displayError('Por favor, insira o nome de uma cidade');
    return;
  }

  if (method === 'fetch') {
    fetchWeather(city);
  } else if (method === 'axios') {
    axiosWeather(city);
  }
}
