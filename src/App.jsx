import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <div class="-mx-9">this is a mx9</div>
    <ul class="flex space-x-10 ml-10">
      <li>Home</li>
      <li>Contact</li>
      <li>Email</li>
      <li>login</li>
    </ul>
    <div class="w-14 mx-8 bg-red-400 rounded-full p-1 px-3 text-white border-green-800 border-2">this is a div</div> */} 
    <div className="mx-4 bg-red-900 text-white my-[10rem]  p-4 rounded-xl md:bg-green-900 md:bg-amber-600 lg:bg-green-300 lg:text-black xl:bg-blue-500">hello sajid haib Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur, temporibus!</div>
    </>
  )
}

export default App
