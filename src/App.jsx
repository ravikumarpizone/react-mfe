import { useState, useEffect } from 'react'
import './App.css'

function App({ preferenceService }) {
  const username = ""
  const [preferencesState, setPreferencesState] = useState({ primaryColor: 'blue', theme: 'light' });

  useEffect(() => {
    if (preferenceService) {
      const subscription = preferenceService.preference$.subscribe((data) => {
        setPreferencesState(data);
      });
      return () => subscription.unsubscribe();
    }
  }, [preferenceService]);

  const changeColor = (color) => {
    if (preferenceService) {
      preferenceService.setPreference({ ...preferencesState, primaryColor: color });
    }
  };

  const toggleTheme = () => {
    if (preferenceService) {
      const newTheme = preferencesState.theme === 'light' ? 'dark' : 'light';
      preferenceService.setPreference({ ...preferencesState, theme: newTheme });
    }
  };

  return (
    <div className={`main-wrapper  ${preferencesState.theme  == "dark" ? "bg-black" : "bg-white"}`}>
      <div className="user-box" style={{ backgroundColor: preferencesState.primaryColor }}>
        <h2>{username}</h2>
        <p>Current Color: {preferencesState.primaryColor}</p>
        <p>Current Theme: {preferencesState.theme}</p>
        
        <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
          <button onClick={() => changeColor('green')} style={{ padding: '5px 10px', cursor: 'pointer' }}>Green</button>
          <button onClick={() => changeColor('yellow')} style={{ padding: '5px 10px', cursor: 'pointer' }}>Yellow</button>
          <button onClick={() => changeColor('blue')} style={{ padding: '5px 10px', cursor: 'pointer' }}>Default blue</button>
          <button onClick={toggleTheme} style={{ padding: '5px 10px', cursor: 'pointer', backgroundColor: '#333', color: '#fff' }}>
            Toggle Theme
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
