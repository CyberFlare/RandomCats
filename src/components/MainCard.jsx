import {useState} from "react";
import './MainCard.css'
import Cats from './Cats'

function MainCard(props) {

  const [catKey, setCatKey] = useState(null)

  return (
    <div className="mainCard">
      <h1>RandomCats</h1>
      <p>Discover cats from your wildest dreams!</p>
      <button onClick={() => setCatKey(k => (k ?? 0) + 1)}>Discover!</button>
      {catKey !== null && <Cats fetchCount={catKey} addBan={props.addBan} bans={props.bans}/>}
    </div>
  )
}

export default MainCard
