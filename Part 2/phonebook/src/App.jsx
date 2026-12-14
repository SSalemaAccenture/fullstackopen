import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Jean Dupont', number: '0600000001', id: 1 },
    { name: 'Marie Curie', number: '0600000002', id: 2 },
    { name: 'Louis Pasteur', number: '0600000003', id: 3 },
    { name: 'Victor Hugo', number: '0600000004', id: 4 }
  ])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  const addPerson = (event) => {
    event.preventDefault()

    if (persons.some((person) => person.name === newName)) {
      alert(`${newName} is already in the phonebook!`)
      return
    }

    if (persons.some((person) => person.number === newNumber)) {
      alert(`${newNumber} is already in the phonebook!`)
      return
    }

    setPersons(
      persons.concat({
        name: newName,
        number: newNumber,
        id: persons.length + 1
      })
    )
    setNewName('')
    setNewNumber('')
  }

  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        filter shown with{' '}
        <input
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        />
      </div>
      <h2>add a new</h2>
      <form onSubmit={addPerson}>
        <div>
          name:{' '}
          <input
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
          />
        </div>
        <div>
          number:{' '}
          <input
            value={newNumber}
            onChange={(event) => setNewNumber(event.target.value)}
          />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {personsToShow.map((person) => (
        <div key={person.id}>
          {person.name} {person.number}
        </div>
      ))}
    </div>
  )
}

export default App
