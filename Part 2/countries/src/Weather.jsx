import { useState, useEffect } from 'react'
import weatherService from './services/weather'

// WMO weather interpretation codes returned by Open-Meteo
const describe = (code) => {
  if (code === 0) return { icon: '☀️', text: 'Clear sky' }
  if (code === 1) return { icon: '🌤️', text: 'Mainly clear' }
  if (code === 2) return { icon: '⛅', text: 'Partly cloudy' }
  if (code === 3) return { icon: '☁️', text: 'Overcast' }
  if (code === 45 || code === 48) return { icon: '🌫️', text: 'Fog' }
  if (code >= 51 && code <= 57) return { icon: '🌦️', text: 'Drizzle' }
  if (code >= 61 && code <= 67) return { icon: '🌧️', text: 'Rain' }
  if (code >= 71 && code <= 77) return { icon: '❄️', text: 'Snow' }
  if (code >= 80 && code <= 82) return { icon: '🌦️', text: 'Rain showers' }
  if (code === 85 || code === 86) return { icon: '🌨️', text: 'Snow showers' }
  if (code >= 95) return { icon: '⛈️', text: 'Thunderstorm' }
  return { icon: '🌡️', text: 'Unknown' }
}

const Weather = ({ capital, latlng }) => {
  const [weather, setWeather] = useState(null)
  const [failed, setFailed] = useState(false)

  const [latitude, longitude] = latlng

  useEffect(() => {
    let ignore = false

    weatherService
      .getCurrent([latitude, longitude])
      .then((current) => {
        if (!ignore) setWeather(current)
      })
      .catch((error) => {
        console.error('Failed to fetch weather:', error)
        if (!ignore) setFailed(true)
      })

    return () => {
      ignore = true
    }
  }, [latitude, longitude])

  if (failed) {
    return <div>Weather for {capital} is not available</div>
  }

  if (weather === null) {
    return <div>Loading weather...</div>
  }

  const { icon, text } = describe(weather.weather_code)

  return (
    <div>
      <h2>Weather in {capital}</h2>
      <div>Temperature {weather.temperature_2m} °C</div>
      <div style={{ fontSize: '3rem' }} title={text} role="img" aria-label={text}>
        {icon}
      </div>
      <div>Wind {weather.wind_speed_10m} m/s</div>
    </div>
  )
}

export default Weather
