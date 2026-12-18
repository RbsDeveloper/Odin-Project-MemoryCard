export type GameStatus = 'jack-in' | 'playing' | 'game over' | 'victory';
export type Difficulty = 'street-kid' | 'netrunner' | 'cyberpsycho';

export interface ClearanceOption {
    id: 'street-kid' | 'netrunner' | 'cyberpsycho',
    badge: string,
    title: string, 
    shardCount: number,
    description: string,
    levelTag: string
}

export interface ShardCard {
    id: string;
    title: string;
    imageUrl: string;
}