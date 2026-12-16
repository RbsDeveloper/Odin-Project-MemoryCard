import './App.css';
import NavBar from './components/layout/NavBar';
import JackInScreen from './components/jack-in/JackInScreen';
import Footer from './components/layout/Footer';
import { useState } from 'react';
import type { Difficulty } from './components/types/game';

function App() {
  const [gameDifficulty, setGameDifficulty] = useState<Difficulty>('netrunner');


  return (
    <>
        <NavBar></NavBar>
        <JackInScreen selectedDifficulty={gameDifficulty} onSelectDifficulty={setGameDifficulty}></JackInScreen>
        <Footer></Footer>
    </>
  )
}

export default App
