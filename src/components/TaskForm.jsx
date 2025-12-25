import { useState } from 'react'
import './TaskForm.css'

function TaskForm({ onAdd }) {
  const [text, setText] = useState('')
  const [category, setCategory] = useState('general')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      onAdd({ text: text.trim(), category })
      setText('')
      setCategory('general')
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form-inputs">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter a new task..."
          className="task-input"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="category-select"
        >
          <option value="general">General</option>
          <option value="work">Work</option>
          <option value="personal">Personal</option>
          <option value="shopping">Shopping</option>
        </select>
      </div>
      <button type="submit" className="add-button">
        Add Task
      </button>
    </form>
  )
}

export default TaskForm

