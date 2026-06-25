import { useState } from 'react'
import './App.css'
import MainCard from './components/MainCard'
import BanList from './components/BanList'

function App() {
  const [bans, setBans] = useState([])

  return (
    <div className="App">
      <div className="main">
        <MainCard />
      </div>
      <BanList bans={bans} />
    </div>
  )
}

export default App
