import ky from 'ky'

const baseUrl = 'https://studies.cs.helsinki.fi/restcountries/api'

const getAll = () => ky.get(`${baseUrl}/all`).json()

export default { getAll }
