import { GoogleGenerativeAI } from '@google/generative-ai'

const apiKey = import.meta.env.VITE_GEMINI_API_KEY

if (!apiKey) {
  console.error('VITE_GEMINI_API_KEY is not set in .env file')
}

const client = new GoogleGenerativeAI(apiKey)
const model = client.getGenerativeModel({ model: 'gemini-3.5-flash' })

export const getRecipe = async (ingredients, userMessage) => {
  const ingredientsList = ingredients.join(', ')
  
  const prompt = `You are a helpful recipe assistant. The user has these ingredients available: ${ingredientsList}

User question: ${userMessage}

Please provide a recipe that uses some of these ingredients. Format your response with:
- A recipe name
- Ingredients needed (mark which ones they already have using checkmarks)
- Step-by-step instructions

Keep it concise and practical.`

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Error calling Gemini API:', error)
    throw new Error('Failed to get recipe. Please try again.')
  }
}
