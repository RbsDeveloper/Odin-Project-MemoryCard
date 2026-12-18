import './App.css';
import NavBar from './components/layout/NavBar';
import JackInScreen from './components/jack-in/JackInScreen';
import Footer from './components/layout/Footer';
import { useState, useEffect } from 'react';
import type { Difficulty } from './components/types/Game';
import FetchCards from './components/utils/Api';

function App() {
  const [gameDifficulty, setGameDifficulty] = useState<Difficulty>('netrunner');

  useEffect(()=>{
    FetchCards();
  },[])

  return (
    <>
        <NavBar></NavBar>
        <JackInScreen selectedDifficulty={gameDifficulty} onSelectDifficulty={setGameDifficulty}></JackInScreen>
        <Footer></Footer>
    </>
  )
}

export default App
