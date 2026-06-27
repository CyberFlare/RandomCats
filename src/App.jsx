import { useState } from 'react'
import './App.css'
import MainCard from './components/MainCard'
import BanList from './components/BanList'

function App() {
  const [bans, setBans] = useState(new Set())

  const addBan = (value) => {
    if (!bans.has(value)) {
      setBans(prev => new Set([...prev, value]))
    }
  }

  const removeBan = (value) => {
    setBans(prev => {
      const next = new Set(prev)
      next.delete(value)
      return next
    })
  }


  return (
    <div className="App">
      <div className="main">
        <MainCard addBan={addBan} bans={bans}/>
      </div>
      <BanList bans={bans} removeBan={removeBan}/>
    </div>
  )
}

export default App
