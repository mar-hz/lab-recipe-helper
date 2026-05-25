import { useState } from 'react'
import './Sidebar.css'

function Sidebar({ ingredients, onAdd, onRemove }) {
  const [input, setInput] = useState('')

  const handleAdd = (e) => {
    if (e.key === 'Enter') {
      onAdd(input)
      setInput('')
    }
  }

  return (
    <div className="sidebar">
      <h2>Your Ingredients</h2>
      
      <div className="ingredient-input">
        <input
          type="text"
          placeholder="Add an ingredient..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleAdd}
        />
      </div>

      <div className="ingredient-list">
        {ingredients.length === 0 ? (
          <p className="empty-message">No ingredients added yet</p>
        ) : (
          ingredients.map((ingredient, index) => (
            <div key={index} className="ingredient-item">
              <span>{ingredient}</span>
              <button
                className="remove-btn"
                onClick={() => onRemove(index)}
                aria-label={`Remove ${ingredient}`}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Sidebar
