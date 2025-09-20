
import { Suspense } from 'react'
import './App.css'
import Coountries from './component/Countries/Coountries'


const countriPromse = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())

function App() {


  return (
    <>
      <Suspense fallback={<p>Hriday Lodng...</p>}>
        <Coountries countriPromse={countriPromse} ></Coountries>
      </Suspense>
    </>
  )
}

export default App
