import { useState, useEffect } from 'react'
import Filter from './Filter'
import PersonForm from './PersonForm'
import Persons from './Persons'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    personService
      .getAll()
      .then((initialPersons) => setPersons(initialPersons))
      .catch((error) => console.error('Failed to fetch persons:', error))
  }, [])

  const addPerson = (event) => {
    event.preventDefault()

    const name = newName.trim()
    const number = newNumber.trim()
    const existingPerson = persons.find((person) => person.name === name)

    if (existingPerson && existingPerson.number === number) {
      alert(`${name} is already in the phonebook!`)
      return
    }

    if (persons.some((person) => person.number === number)) {
      alert(`${number} is already in the phonebook!`)
      return
    }

    if (existingPerson) {
      if (
        !window.confirm(
          `${name} is already added to phonebook, replace the old number with a new one?`
        )
      ) {
        return
      }

      personService
        .update(existingPerson.id, { ...existingPerson, number })
        .then((updatedPerson) => {
          setPersons(
            persons.map((person) =>
              person.id === updatedPerson.id ? updatedPerson : person
            )
          )
          setNewName('')
          setNewNumber('')
        })
        .catch((error) => {
          console.error('Failed to update person:', error)
          alert(`Could not update ${name}, please try again`)
        })
      return
    }

    personService
      .create({ name, number })
      .then((createdPerson) => {
        setPersons(persons.concat(createdPerson))
        setNewName('')
        setNewNumber('')
      })
      .catch((error) => {
        console.error('Failed to add person:', error)
        alert(`Could not add ${name}, please try again`)
      })
  }

  const deletePerson = (person) => {
    if (!window.confirm(`Delete ${person.name} ?`)) {
      return
    }

    personService
      .remove(person.id)
      .then(() => setPersons(persons.filter((p) => p.id !== person.id)))
      .catch((error) => {
        console.error('Failed to delete person:', error)
        alert(`Could not delete ${person.name}, please try again`)
      })
  }

  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>

      <Filter
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      />

      <h3>Add a new</h3>

      <PersonForm
        onSubmit={addPerson}
        newName={newName}
        onNameChange={(event) => setNewName(event.target.value)}
        newNumber={newNumber}
        onNumberChange={(event) => setNewNumber(event.target.value)}
      />

      <h3>Numbers</h3>

      <Persons persons={personsToShow} onDelete={deletePerson} />
    </div>
  )
}

export default App
