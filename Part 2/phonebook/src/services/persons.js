import ky from 'ky'

const baseUrl = 'http://localhost:3001/persons'

const getAll = () => ky.get(baseUrl).json()
const create = (newPerson) => ky.post(baseUrl, { json: newPerson }).json()

const update = (id, updatedPerson) =>
  ky.put(`${baseUrl}/${id}`, { json: updatedPerson }).json()

const remove = (id) => ky.delete(`${baseUrl}/${id}`)

export default { getAll, create, update, remove }