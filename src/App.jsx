import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FisrtComponent from './components/FirstComponent'
import TemplateExpressions from './components/TemplateExpressions'
import MyComponent from './components/MyComponent'
import Challenge from './components/Challenge'
import FinalChallenge from './components/FinalChallenge'
import OptionalChallenge from './components/OptionalChallenge'
import Events from './components/Event'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='App'>
      <h1>Fundamentos React</h1>
      <FisrtComponent />
      <TemplateExpressions />
      <MyComponent />
      <MyComponent />
      <Events/>
      <Challenge/> 
      <FinalChallenge x={5} y={7} />
      <FinalChallenge x={10} y={20} />
      <FinalChallenge x={3} y={9} /> 
      <OptionalChallenge/>
    </div>
  )
}

export default App
