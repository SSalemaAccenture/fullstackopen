import { useState, useEffect } from 'react'
import Countries from './Countries'
import countryService from './services/countries'

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [selectedCode, setSelectedCode] = useState(null)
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

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    setSelectedCode(null)
  }

  return (
    <div>
      <div>
        find countries <input value={query} onChange={handleQueryChange} />
      </div>

      {loadFailed && <div>Could not load the list of countries</div>}
      {search !== '' && (
        <Countries
          countries={matches}
          selectedCode={selectedCode}
          onShow={setSelectedCode}
        />
      )}
    </div>
  )
}

export default App
