import type{ ShardCard } from "../types/game";

const DECKODEX_URL = "https://deckodex.com/api/v1/cyberpunk/cards"

async function FetchCards(): Promise<ShardCard[]> {
    const response = await fetch(DECKODEX_URL);
    if (!response.ok) {
    throw new Error(`Api  failed with status: ${response.status}`);
  }
    
    const json = await response.json();
    const seenNames = new Set<string>();
    const uniqueCards: ShardCard[] = [];

    for(const item of json.cards) {
      const baseName = item.name.split(':')[0].trim().toLowerCase();

      if(!seenNames.has(baseName)) {
        seenNames.add(baseName);

        uniqueCards.push({
          id:String(item.cardNumber),
          title: String(item.name),
          imageUrl: String(item.prints[0].imageUrl),
        });
      }
    }
    return uniqueCards
};

export default FetchCards