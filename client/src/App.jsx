import { useState, useEffect } from 'react'
import { ModeContext } from './contexts/ModeContext';
import './App.css'
import MenuButton from './components/MenuButton';
import MainPage from './components/MainPage';
import HousePage from './components/HousePage';
import ToDoPage from './components/toDoPage';
import WeeklyMenu from './components/WeeklyMenu';

export default function App(){
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [screen, setScreen] = useState('main');
  const [selectedHouse, setSelectedHouse] = useState(null);
  const [homes, setHomes] = useState([]);
  const [homeIndex, setHomeIndex] = useState(0);
  const modeClass = isDarkMode ? 'dark' : 'light';

  useEffect(() => {
    fetchHouses();
  }, []);

  async function fetchHouses()
  {
    try{
      const response = await fetch('http://localhost:4000/api/v1/houses');
      if(!response.ok){
        throw new Error('HTTP Error:', response.status);
      }
      const houses = await response.json();
      setHomes(houses);
      setHomeIndex(houses.length);
    } catch(err){
      console.log('ERROR:', err.message);
    } finally{

    }
  }

  function handleClickMode(){
    setIsDarkMode(!isDarkMode);
  }

  function handleVisitHome(home){
    setSelectedHouse(home);
    setScreen('house');
  }

  function handleBackHome(){
    setSelectedHouse(null);
    setScreen('main');
  }

  function handleAddHome(){
    const newHome = {houseName: 'house ' + homeIndex, deleted: 0};
    async function postHome(){
      try{
        const response = await fetch('http://localhost:4000/api/v1/houses',{
          method: 'POST',
          headers: { 'Content-Type': 'application/json'},//, Authorization: `Bearer ${token}` },
          body: JSON.stringify(newHome)
        })
        if(!response.ok){
          const error = await response.json().catch(() => ({error: 'Unknown'}));
          return alert('Create home failed:', (error.error||response.statusText));
        }
        const data = await response.json();
        const createdHome = data.house;
        setHomes([
          ...homes,
          createdHome
        ]);
      } catch(err){

      } finally{

      }
    }
    postHome();
    setHomeIndex(homeIndex + 1);
  }

  function updateHomes(updatedHome, goBack = false){
    setHomes(currentHomes => currentHomes.map(home => {
      if(home._id === updatedHome._id) {
        return {...home, deleted: updatedHome.deleted};
      }
      return home;
    }));

    if(goBack) {
      handleBackHome();
    }
  }

  function renderScreen(){
    switch(screen){
      case 'main':
        return (
          <div className="page-container">
            <MainPage onVisitHome={handleVisitHome} initialHomes={homes} onAddHome={handleAddHome} />
          </div>
        );
      case 'house':
        return (
          <div className="page-container">
            <HousePage home={selectedHouse} onBack={handleBackHome} updateHomes={updateHomes} setScreen={setScreen} fetchHouses={fetchHouses} />
          </div>
        );
        case 'todo':
          return (
            <div className="page-container--flex">
              <ToDoPage setScreen={setScreen} houseId={selectedHouse?._id} />
            </div>
          );
      case 'menu':
        return (
          <div className='page-container--flex' >
            <WeeklyMenu setScreen={setScreen} houseId={selectedHouse?._id} />
          </div>
        );
      case 'expenses':
          break;
      case 'calendar':
          break;
      default:
        throw 'Error';
    }
  }

  return (
    <ModeContext value={modeClass}>
      <div className={`app ${modeClass}`}>
        <div className="menu-bar">
          <MenuButton title='home' svgClass='home' handleClick={() => setScreen('main')} >
            <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
              <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
              <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            </g>
          </MenuButton>

          <MenuButton title={isDarkMode ? 'light-mode' : 'dark-mode'} svgClass='mode' handleClick={handleClickMode}>
            {isDarkMode ?
              <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                <circle cx="12" cy="12" r="4"/>
                <path d="M12 4h.01M20 12h.01M12 20h.01M4 12h.01m13.647-5.657h.01m-.01 11.314h.01m-11.324 0h.01m-.01-11.314h.01"/>
              </g>
              :
              <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>
            }
          </MenuButton>
        </div>
        
        { renderScreen() }
      </div>
    </ModeContext>
  );
}