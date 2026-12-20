import './App.css';
import NavBar from './components/layout/NavBar';
import JackInScreen from './components/jack-in/JackInScreen';
import Footer from './components/layout/Footer';
import { useState, useEffect } from 'react';
import { GameStatus, type Difficulty, type ShardCard } from './components/types/Game';
import FetchCards from './components/utils/Api';

const gameConfigMap: Record<Difficulty, {numberOfCards: number}> = {
  'street-kid':{
    numberOfCards:6
  },
  netrunner:{
    numberOfCards:10
  },
  cyberpsycho:{
    numberOfCards:16
  }
}

function shuffleArray<T>(array:T[]):T[]{
  const copy = [...array];
  for(let i = copy.length -1; i > 0; i--){
    const j=Math.floor(Math.random() * (i+1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy
}

function App() {
  const [gameDifficulty, setGameDifficulty] = useState<Difficulty>('netrunner');
  const [error, setError] = useState <string|null> (null);
  const [isLoading, setLoading] = useState(true);
  const [allCards, setAllCards] = useState<ShardCard[]>([]);
  const [gameCards, setGameCards] = useState<ShardCard[]>([]);
  const [extractedIds, setExtractedIds] = useState<string[]>([]);
  const [bestScore, setBestScore] = useState<Record<Difficulty, number>>({
    'street-kid':0,
    netrunner:0,
    cyberpsycho:0,
  })
  const [gamePhase, setGamePhase] = useState<GameStatus>('jack-in');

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

  function handleJackIn() {
    const numberOfCards = gameConfigMap[gameDifficulty].numberOfCards;
    const cardsForTheRun = shuffleArray(allCards).slice(0, numberOfCards);

    setGameCards(cardsForTheRun);
    setExtractedIds([]);
    setGamePhase('playing');  
  }

  return (
    <>
        <NavBar></NavBar>
        <JackInScreen selectedDifficulty={gameDifficulty} onSelectDifficulty={setGameDifficulty} error={error} isLoading={isLoading} onStartGame={handleJackIn}></JackInScreen>
        <Footer></Footer>
    </>
  )
}

export default App
