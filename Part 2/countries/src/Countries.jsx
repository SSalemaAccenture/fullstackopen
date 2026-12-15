import Country from './Country'

const Countries = ({ countries, selectedCode, onShow }) => {
  if (countries.length > 10) {
    return <div>Too many matches, specify another filter</div>
  }

  if (countries.length === 0) {
    return <div>No matches</div>
  }

  if (countries.length === 1) {
    return <Country country={countries[0]} />
  }

  const selected = countries.find((country) => country.cca3 === selectedCode)

  return (
    <div>
      {countries.map((country) => (
        <div key={country.cca3}>
          {country.name.common}{' '}
          <button onClick={() => onShow(country.cca3)}>show</button>
        </div>
      ))}
      {selected && <Country country={selected} />}
    </div>
  )
}

export default Countries
