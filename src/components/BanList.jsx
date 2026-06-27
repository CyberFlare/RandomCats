import './BanList.css'

function BanList({ bans, removeBan }) {
  return (
    <aside className="banlist">
      <h2>Ban List</h2>
      <p>Select an attribute in your listing to ban it</p>
      {bans.size > 0 && (
        <ul>
          {[...bans].map((b, i) => (
            <li key={i}>
              <button className="attr-btn" onClick={() => removeBan(b)}>{b}</button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export default BanList
