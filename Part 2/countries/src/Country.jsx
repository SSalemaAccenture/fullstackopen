import Weather from './Weather'

const Country = ({ country }) => {
  const capital = (country.capital ?? [])[0]
  const latlng = country.capitalInfo?.latlng

  return (
    <div>
      <h1>{country.name.common}</h1>
      <div>Capital {(country.capital ?? []).join(', ')}</div>
      <div>Area {country.area.toLocaleString('en-US')} km²</div>

      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages ?? {}).map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>

      <img src={country.flags.png} alt={country.flags.alt} width="200" />

      {capital && latlng && (
        <Weather key={country.cca3} capital={capital} latlng={latlng} />
      )}
    </div>
  )
}

export default Country
