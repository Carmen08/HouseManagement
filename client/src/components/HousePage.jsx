import { useState, useEffect } from "react";
import './housePage.css';
import HouseMenu from "./HouseMenu";

export default function HousePage({ home, updateHomes, setScreen, fetchHouses }) {
  const [houseTitle, setHouseTitle] = useState(home.houseName);
  
  useEffect(() => {
    fetchHouses();
  }, [houseTitle]);

  function handleUpdateTitle(title){
    setHouseTitle(title);
    updateHomes({
      ...home,
      houseName: title
    });
  }

  async function fetchUpdateHouse(){
    const updatedHome = {
      ...home,
      houseName: houseTitle
    };
    const response = await fetch(`http://localhost:4000/api/v1/houses/${home._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json'},//, Authorization: `Bearer ${token}` },
        body: JSON.stringify(updatedHome)
    });
    if(!response.ok){
      const err = await response.json().catch(() => {error: 'Unknown'});
      alert('Failed to update:', (err.error || response.statusText));
      return;
    }

    const updated = await response.json().house;
    setHouseTitle(houseTitle);
    updateHomes(updated);
  }

  function handleDeleteHome(){
    async function fetchDeleteHome(){
      const response = await fetch(`http://localhost:4000/api/v1/houses/${home._id}`, {
        method: 'DELETE'
        //, headers: {Authorization: `Bearer ${token}`}
      })
      if(!response.ok){
        const err = await response.json().catch(() => ({error: 'Unknown'}));
        alert('Failed to delete: ' + (err.error || response.statusText));
        return;
      }
      const json = await response.json();
      const deleted = json.deleted;
      
      updateHomes({
        ...deleted,
        deleted: 1
      }, true);
    }
    fetchDeleteHome();
  }

  return (
    <div className="house-page">
      <EditableTitle text={houseTitle} updateTitle={handleUpdateTitle} deleteHome={handleDeleteHome} updateHomeDb={fetchUpdateHouse} />
      <HouseMenu setScreen={setScreen} />
    </div>
  );
}


function EditableTitle({ text, updateTitle, deleteHome, updateHomeDb }){
  const [isEditing, setIsEditing] = useState(false);

  function handleKewyDown(e){
    if(e.key === 'Enter'){
      setIsEditing(false);
      updateHomeDb();
    }
  }

  function handleDelete(){
    const result = confirm('Are you sure you want to delete this home?');
    if(result){
      deleteHome();
    }
  }

  return (
    <section className="title">
      {isEditing ? <input name='title' className="input" value={text} onChange={e => updateTitle(e.target.value)} onKeyDown={handleKewyDown} autoFocus></input> : <h1>{text}</h1>}
      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="image" onClick={() => setIsEditing(true)}>
        <title>edit</title><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4"/>
      </svg>
      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="delete" onClick={handleDelete}>
        <title>delete</title>
        <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 11v6m4-6v6m5-11v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
      </svg>
    </section>
  );
}