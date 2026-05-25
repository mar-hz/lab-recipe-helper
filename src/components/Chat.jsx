import { useState, useRef, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import { getRecipe } from '../services/geminiService'
import './Chat.css'

function Chat({ ingredients }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (e) => {
    e.preventDefault()
    
    if (!input.trim()) return
    if (ingredients.length === 0) {
      setMessages([...messages, {
        type: 'assistant',
        content: 'Please add some ingredients first!'
      }])
      return
    }

    const userMessage = input
    setInput('')
    setMessages(prev => [...prev, { type: 'user', content: userMessage }])
    setLoading(true)

    try {
      const response = await getRecipe(ingredients, userMessage)
      setMessages(prev => [...prev, { type: 'assistant', content: response }])
    } catch (error) {
      setMessages(prev => [...prev, { 
        type: 'assistant', 
        content: error.message || 'Sorry, something went wrong. Please try again.' 
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>Recipe Assistant</h1>
        <p className="ingredient-count">
          {ingredients.length} ingredient{ingredients.length !== 1 ? 's' : ''} added
        </p>
      </div>

      <div className="messages">
        {messages.length === 0 && (
          <div className="welcome-message">
            <p>Add some ingredients and ask for a recipe!</p>
          </div>
        )}
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.type}`}>
            <div className="message-content">
              {message.type === 'assistant' ? (
                <ReactMarkdown>{message.content}</ReactMarkdown>
              ) : (
                message.content
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="message assistant">
            <div className="message-content loading">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="input-area" onSubmit={handleSend}>
        <input
          type="text"
          placeholder="Ask for a recipe..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading || ingredients.length === 0}
        />
        <button type="submit" disabled={loading || ingredients.length === 0 || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  )
}

export default Chat
