import { useState, useEffect } from 'react'
import Countries from './Countries'
import countryService from './services/countries'

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    countryService
      .getAll()
      .then((allCountries) => setCountries(allCountries))
      .catch((error) => {
        console.error('Failed to fetch countries:', error)
        setLoadFailed(true)
      })
  }, [])

  const search = query.trim().toLowerCase()
  const matches = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search)
  )

  return (
    <div>
      <div>
        find countries{' '}
        <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>

      {loadFailed && <div>Could not load the list of countries</div>}
      {search !== '' && <Countries countries={matches} />}
    </div>
  )
}

export default App
