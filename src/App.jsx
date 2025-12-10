import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div class="-mx-9">this is a mx9</div>
    <ul class="flex space-x-10 ml-10">
      <li>Home</li>
      <li>Contact</li>
      <li>Email</li>
      <li>login</li>
    </ul>
    <div class="w-14 mx-8 bg-red-400 rounded-full p-1 px-3 text-white border-green-800 border-2">this is a div</div>
    </>
  )
}

export default App
