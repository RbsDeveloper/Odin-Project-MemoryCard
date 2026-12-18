import './App.css';
import NavBar from './components/layout/NavBar';
import JackInScreen from './components/jack-in/JackInScreen';
import Footer from './components/layout/Footer';
import { useState, useEffect } from 'react';
import type { Difficulty, ShardCard } from './components/types/Game';
import FetchCards from './components/utils/Api';

function App() {
  const [gameDifficulty, setGameDifficulty] = useState<Difficulty>('netrunner');
  const [error, setError] = useState <string|null> (null);
  const [isLoading, setLoading] = useState(true);
  const [allCards, setAllCards] = useState<ShardCard[]>([]);

  useEffect(()=>{
    async function loadCards() {
      try{
        setError(null);
        setLoading(true);
        const cards = await FetchCards();

        setAllCards(cards);

      } catch(err){
        setError(err instanceof Error ? err.message: "Failed to establish neural link")
      } finally {
        setLoading(false);
      }
    }

    loadCards()
  },[])

  return (
    <>
        <NavBar></NavBar>
        <JackInScreen selectedDifficulty={gameDifficulty} onSelectDifficulty={setGameDifficulty} error={error} isLoading={isLoading}></JackInScreen>
        <Footer></Footer>
    </>
  )
}

export default App
