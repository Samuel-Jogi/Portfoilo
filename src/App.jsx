import { useState } from 'react'
import './App.css'
import PersonalInfo from './Components/PersonalInfo.jsx'
import Experience from './Components/Experience'
import Skills from './Components/Skills'
import Projects from './Components/Projects'
import Contact from './Components/Contact'
import HeaderLeft from './Components/HeaderLeft'

function App() {
  const [count, setCount] = useState(0)

  return (
  <div className="flex min-h-screen w-screen
  subpixel-antialiased">
    <HeaderLeft/>
    <main className="flex-[3]">
      <PersonalInfo/>
      <Experience/>
      <Projects/>
      <Skills/>
      <Contact/>
    </main>
  </div>
  )
}

export default App
