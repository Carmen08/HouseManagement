import { useState } from "react";
import './housePage.css';

export default function HousePage({ home, onBack, updateHomes }) {
  const [houseTitle, setHouseTitle] = useState(home.houseName);

  function handleUpdateTitle(title){
    setHouseTitle(title);
    updateHomes({
      ...home,
      houseName: title
    });
  }

  return (
    <div className="house-page">
      <EditableTitle text={houseTitle} updateTitle={handleUpdateTitle} />
      <p>House details will go here.</p>
    </div>
  );
}


function EditableTitle({ text, updateTitle }){
  const [isEditing, setIsEditing] = useState(false);

  function handleKewyDown(e){
    if(e.key === 'Enter'){
      setIsEditing(false);
    }
  }

  return (
    <section className="title">
      {isEditing ? <input name='title' className="input" value={text} onChange={e => updateTitle(e.target.value)} onKeyDown={handleKewyDown} autoFocus></input> : <h1>{text}</h1>}
      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="image" onClick={() => setIsEditing(true)}>
        <title>edit</title><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4"/>
      </svg>
    </section>
  );
}