import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {

    fetch("http://127.0.0.1:8000/usuarios")
      .then((response) => response.json())
      .then((data) => {
        console.log(data)
        setUsuarios(data)
      })
      .catch((error) => console.log(error))

  }, [])

  return (
    <div className="container">

      <h1>✨ Api usuarios ✨</h1>

      {usuarios.map((u) => (
        <div key={u.id}>

          <h2>{u.nombre}</h2>
          <p>Edad: {u.edad}</p>

        </div>
      ))}

    </div>
  )
}

export default App

