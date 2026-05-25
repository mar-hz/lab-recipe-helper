import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Chat from './components/Chat'
import './App.css'

function App() {
  const [ingredients, setIngredients] = useState([])

  const addIngredient = (ingredient) => {
    if (ingredient.trim() && !ingredients.includes(ingredient.trim())) {
      setIngredients([...ingredients, ingredient.trim()])
    }
  }
  
  const removeIngredient = (index) => {
    setIngredients(ingredients.filter((_, i) => i !== index))
  }

  return (
    <div className="app-container">
      <Sidebar 
        ingredients={ingredients} 
        onAdd={addIngredient}
        onRemove={removeIngredient}
      />
      <Chat ingredients={ingredients} />
    </div>
  )
}

export default App;