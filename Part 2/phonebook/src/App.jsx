import { useState, useEffect, useRef } from 'react'
import Filter from './Filter'
import Notification from './Notification'
import PersonForm from './PersonForm'
import Persons from './Persons'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notification, setNotification] = useState(null)
  const notificationTimeout = useRef(null)

  useEffect(() => {
    personService
      .getAll()
      .then((initialPersons) => setPersons(initialPersons))
      .catch((error) => console.error('Failed to fetch persons:', error))
  }, [])

  const notify = (message, type = 'success') => {
    clearTimeout(notificationTimeout.current)
    setNotification({ message, type })
    notificationTimeout.current = setTimeout(() => setNotification(null), 5000)
  }

  const handleRemovedPerson = (person) => {
    setPersons((current) => current.filter((p) => p.id !== person.id))
    notify(
      `Information of ${person.name} has already been removed from server`,
      'error'
    )
  }

  const addPerson = (event) => {
    event.preventDefault()

    const name = newName.trim()
    const number = newNumber.trim()
    const existingPerson = persons.find((person) => person.name === name)

    if (existingPerson && existingPerson.number === number) {
      notify(`${name} is already in the phonebook!`, 'error')
      return
    }

    if (persons.some((person) => person.number === number)) {
      notify(`${number} is already in the phonebook!`, 'error')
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
          notify(`Updated the number of ${updatedPerson.name}`)
        })
        .catch((error) => {
          if (error.response?.status === 404) {
            handleRemovedPerson(existingPerson)
            return
          }
          console.error('Failed to update person:', error)
          notify(`Could not update ${name}, please try again`, 'error')
        })
      return
    }

    personService
      .create({ name, number })
      .then((createdPerson) => {
        setPersons(persons.concat(createdPerson))
        setNewName('')
        setNewNumber('')
        notify(`Added ${createdPerson.name}`)
      })
      .catch((error) => {
        console.error('Failed to add person:', error)
        notify(`Could not add ${name}, please try again`, 'error')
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
        if (error.response?.status === 404) {
          handleRemovedPerson(person)
          return
        }
        console.error('Failed to delete person:', error)
        notify(`Could not delete ${person.name}, please try again`, 'error')
      })
  }

  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>

      <Notification notification={notification} />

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
