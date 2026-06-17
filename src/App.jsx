import './app.css'
import React, { useEffect, useState } from 'react'
import { Form } from './components/Form'
import Passwords from './components/Passwords'

function App() {
  const [passwordArray, setPasswordArray] = useState([])
  const [editingPassword, setEditingPassword] = useState(null)

  useEffect(() => {
    const password = localStorage.getItem('password')
    if (password) {
      setPasswordArray(JSON.parse(password))
    }
  }, [])

  const savePasswords = (updatedArray) => {
    setPasswordArray(updatedArray)
    localStorage.setItem('password', JSON.stringify(updatedArray))
  }

  const handleEdit = (passwordItem) => {
    setEditingPassword(passwordItem)
  }

  const handleDelete = (id) => {
    const updatedArray = passwordArray.filter((item) => item.id !== id)
    savePasswords(updatedArray)
    if (editingPassword?.id === id) {
      setEditingPassword(null)
    }
  }

  const clearEditing = () => {
    setEditingPassword(null)
  }

  return (
    <>
      <img className='logo' src="/logo-removebg-preview.png" alt="" />
      <Form
        passwordArray={passwordArray}
        savePasswords={savePasswords}
        editingPassword={editingPassword}
        clearEditing={clearEditing}
      />
      <Passwords Pass={passwordArray} onDelete={handleDelete} onEdit={handleEdit} />
    </>
  )
}

export default App
