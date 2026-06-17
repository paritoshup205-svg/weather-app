document.addEventListener('DOMContentLoaded',function(){
 const cityInput = document.getElementById("city-input");
 const getWeatherBtn = document.getElementById("get-weather-btn");
 const cityNameDisplay = document.getElementById("city-name");
 const temperatureDisplay = document.getElementById("temperature");
 const weatherInfo = document.getElementById("weather-info");
 const descriptionDisplay = document.getElementById("description");
 const errorMessage = document.getElementById("error-message");

const API_KEY = "aba844a92829b871c7a55cd20dae4580";


getWeatherBtn.addEventListener('click', async function(){
  const city = cityInput.value.trim()
  if(!city) return

// it may throw an error
// server/database is always in another cotinnennt
try {
 const weatherData = await fetchWeatherData(city)
 displayWeatherData(weatherData)
} catch (error) {
  showError()
}

  
})


async function fetchWeatherData(city){
  // get the data
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`; 

  const response = await fetch(url) // response is object
  console.log(typeof response)
  console.log("Response",response)

  if(!response.ok) //ok is a property in response object and jab vo true hoti hai toh value pass on hoti hai nhi hogi to error aayega
  {
    throw new Error("City not found")
  }

  const data = await response.json() // convert it into jsonn so that its a proper object and i cann extract each of the data
  return data
}

function displayWeatherData(weatherdata){
  //
  console.log(weatherdata)
  const {name, main, weather} = weatherdata
  cityNameDisplay.textContent = name
  temperatureDisplay.textContent = `Temperature : ${main.temp}`
  descriptionDisplay.textContent = `Weather : ${weather[0].description}`;

  // unnlock the display as we have initiades a class hidden

  weatherInfo.classList.remove('hidden')
  errorMessage.classList.add('hidden')

}

function showError(){
  weatherInfo.classList.add('hidden')
  errorMessage.classList.remove('hidden')
}
})