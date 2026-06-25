import './BanList.css'

function BanList({ bans }) {
  return (
    <aside className="banlist">
      <h2>Ban List</h2>
      {bans.length === 0 ? (
        <p className="ban-hint">Select an attribute in your listing to ban it</p>
      ) : (
        <ul>
          {bans.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
      )}
    </aside>
  )
}

export default BanList
