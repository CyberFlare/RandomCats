import {useState, useEffect} from "react";
import './Cats.css'

function Cats({ fetchCount }) {
  const API_KEY = import.meta.env.VITE_CATAPIKEY;  

  const link = `https://api.thecatapi.com/v1/images/search?limit=1&has_breeds=1&order=RAND&api_key=${API_KEY}`

  const [cat, setCat] = useState([])

  useEffect(() => {
    callAPI(link)
  }, [fetchCount])

  const callAPI = async (query) => {
    const response = await fetch(query);
    const json = await response.json();
    if (json == null) {
      alert("Oops! Something went wrong with that query, let's try again!")
    }
    else {
        parseCat(json)
    }
  }

  
    const parseCat = (json) => {
        console.log(json);
        const [{ url, breeds }] = json;
        if (!breeds || breeds.length === 0) return callAPI(link);
        const [{ name, origin, temperament }] = breeds;

        setCat({
            breed: name,
            img: url,
            origin: origin,
            temperament: temperament.split(", ")
        });
    };

  return (
    <div className="cats">
      {cat.breed && (
        <div className="attr-buttons">
          <button className="attr-btn">{cat.breed}</button>
          <button className="attr-btn">{cat.origin}</button>
          {cat.temperament.map((t, i) => (
            <button key={i} className="attr-btn">{t}</button>
          ))}
        </div>
      )}
      <img src={cat.img}></img>
    </div>
  )
}

export default Cats
