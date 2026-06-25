import {useState} from "react";
import './MainCard.css'
import Cats from './Cats'

function MainCard() {

  const [catKey, setCatKey] = useState(null)

  return (
    <div className="mainCard">
      <h1>Veni Vici!</h1>
      <p>Discover cats from your wildest dreams!</p>
      <button onClick={() => setCatKey(k => (k ?? 0) + 1)}>Discover!</button>
      {catKey !== null && <Cats fetchCount={catKey} />}
    </div>
  )
}

export default MainCard
