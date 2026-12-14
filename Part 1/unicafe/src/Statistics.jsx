const Statistics = ({ good, neutral, bad }) => {
  const all = good + neutral + bad
  const average = all === 0 ? 0 : Math.round(((good - bad) / all) * 10) / 10
  const positive = all === 0 ? 0 : Math.round((good / all) * 1000) / 10

  return (
    <div>
      <h1>stats:</h1>
      <div>good {good}</div>
      <div>neutral {neutral}</div>
      <div>bad {bad}</div>
      <div>all {all}</div>
      <div>average {average}</div>
      <div>positive {positive} %</div>
    </div>
  )
}

export default Statistics
