import { useState } from 'react'
import './App.css'

function App() {
  const [list, setlist] = useState([])
  const [inpValue, setInpValue] = useState("")
  const [editId, setEditId] = useState(null)

  function handleAddTask() {
    if (!inpValue) {
      alert("add task")
      return
    }
    setlist((prev) => [...prev, { task: inpValue, id: (editId ? editId : Date.now()) }])
    setInpValue("")
    console.log(editId);
    console.log(list);


    setEditId(null)
  }

  function handleDelete(id) {
    setlist(list.filter(elem => elem.id !== id))
  }

  function handleEdit(id, i) {
    setEditId(id)

    setInpValue(list[i].task)

    handleDelete(id)
  }

  return (
    <div className='container'>
      <div className="inp-btn">
        <input type="text" value={inpValue} onChange={(e) => setInpValue(e.target.value)} />
        <button className='add-Task' onClick={handleAddTask}>Add Task</button>
        <button onClick={() => setlist([])}>Delete All</button>

      </div>
      <ul>
        {list.map((elem, i) => {
          return <li key={elem.id}><span>{elem.task}</span>
            <div className="btns">
              <button className='add-Task' onClick={() => handleEdit(elem.id, i)}>edit</button>
              <button onClick={() => handleDelete(elem.id)}>delete</button>
            </div>
          </li>
        })}
      </ul>
    </div>
  )
}

export default App
