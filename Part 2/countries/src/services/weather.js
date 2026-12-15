import ky from 'ky'

const baseUrl = 'https://api.open-meteo.com/v1/forecast'

const getCurrent = ([latitude, longitude]) =>
  ky
    .get(baseUrl, {
      searchParams: {
        latitude,
        longitude,
        current: 'temperature_2m,wind_speed_10m,weather_code',
        wind_speed_unit: 'ms'
      }
    })
    .json()
    .then((data) => data.current)

export default { getCurrent }
