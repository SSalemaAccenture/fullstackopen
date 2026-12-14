import StatisticLine from './StatisticLine'

const Statistics = ({ good, neutral, bad }) => {
  const all = good + neutral + bad

  if (all === 0) {
    return (
      <div>
        <h1>stats:</h1>
        <div>No feedback yet!</div>
      </div>
    )
  }

  const average = Math.round(((good - bad) / all) * 10) / 10
  const positive = Math.round((good / all) * 1000) / 10

  return (
    <div>
      <h1>stats:</h1>
      <table>
        <tbody>
          <StatisticLine text="good" value={good} />
          <StatisticLine text="neutral" value={neutral} />
          <StatisticLine text="bad" value={bad} />
          <StatisticLine text="all" value={all} />
          <StatisticLine text="average" value={average} />
          <StatisticLine text="positive" value={`${positive} %`} />
        </tbody>
      </table>
    </div>
  )
}

export default Statistics
