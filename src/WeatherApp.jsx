import React,{useState} from 'react'
import './WeatherApp.css'

const WeatherApp = () => {

    const[city,setCity]=useState("")

    const API_KEY="ee4712a107b7f9dad2ebda027ad2eb9a"


    const[weather,setWeather] =useState(null)

    const getWeather=async()=>{
        const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}
            &appid=ee4712a107b7f9dad2ebda027ad2eb9a&units=metric`
        const response=await fetch(url)
        const data=await response.json()

        setWeather({
            city:data.name,
            temp:data.main.temp,
            condition:data.weather[0].main
        })
    }

  return (
     <div className="container">
  <input
    className="Inputbox"
    type="text"
    placeholder="Enter City"
    value={city}
    onChange={(e) => setCity(e.target.value)}
  />

  <button className="btn" onClick={getWeather}>
    Get Weather
  </button>

  {weather && (
    <div className="weather-card">
      <h1>{weather.city}</h1>
      <h1>{weather.temp}</h1>
      <h1>{weather.condition}</h1>
    </div>
  )}
</div>
  )
}

export default WeatherApp