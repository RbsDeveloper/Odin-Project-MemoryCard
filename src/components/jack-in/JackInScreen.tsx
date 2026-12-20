import ProtocolAccordion from './ProtocolRules';
import ClearanceCard from './ClearanceCard';
import { ArrowUpRightIcon, DiamondIcon } from '@phosphor-icons/react'
import type { ClearanceOption, Difficulty } from '../types/game';

interface jackInScreenProps {
    selectedDifficulty: Difficulty,
    onSelectDifficulty: (diff: Difficulty) => void;
    error: string|null;
    isLoading: boolean;
    onStartGame:()=>void;
}

function JackInScreen ({selectedDifficulty, onSelectDifficulty, error, isLoading, onStartGame}:jackInScreenProps){

    const clearanceCardsList : ClearanceOption[] = [
        {
            id: 'street-kid',
            badge: 'LOW ICE',
            title: 'STREET KID',
            shardCount: 6,
            description: 'For the curious. Stay off the radar.',
            levelTag: 'LEVEL_01',
        },
        {
            id: 'netrunner',
            badge: 'MODERAET ICE',
            title: 'NETRUNNER',
            shardCount: 10,
            description: 'Know the grid. Trust your memory.',
            levelTag: 'LEVEL_02',
        },
        {
            id: 'cyberpsycho',
            badge: 'LETHAL ICE',
            title: 'CYBERPSYCHO',
            shardCount: 16,
            description: 'No safety net. No second chances.',
            levelTag: 'LEVEL_03',
        }
    ]

    let statusHeadline = 'NEURAL LINK READY';
    let statusSubtext = 'Awaiting operator authorization';

    if(isLoading) {
        statusHeadline = 'SYNCING DATA SHARDS...'
        statusSubtext = 'Establishing neural link with night city servers';
    } else if(error) {
        statusHeadline = 'CONNECTION LOST';
        statusSubtext = error;
    }


    return (
        <div className="outer-wrapper">

            <div className="terminal-top-bar">
                <p><span className='connection-dot'></span>SECURE CONNECTION ESTABLISHED</p>
                <p>NIGHT CITY / SECTOR 07</p>
            </div>

            <div className="terminal">
                <div className="terminal-header">
                    <p className='left-sequence-tag'>// SYS.BOOT_SEQUENCE_v2.077 // MEMORY_TEST</p>
                    <div className='network-diagnostic'>
                        <p>NET://127.0.0.1</p>
                        <p>ENCRYPTION: AES-512</p>
                    </div>
                </div>

                <div className="hero-title-block">
                    <h1 className='game-title'>NEURAL <span className='title-accent'>BREACH_</span></h1>
                    <p className='game-subtitle'>
                        Your mind is the exploit. Your memory is the weapon.
                        <br/>
                        Extract unique data shards without triggering duplicate memory loops.
                    </p>    
                </div>

                <div className="section-divider">
                    <span className="section-label"><span className="step-num">01 /</span> SELECT SECURITY CLEARANCE</span>
                    <div className="divider-line"></div>
                    <span className='levels-count'> 3 levels available</span>
                </div>

                <div className="clearance-cards-container" id='clearanceContainer'>
                    {clearanceCardsList.map( (cardObj) => (<ClearanceCard key={cardObj.id} option={cardObj} selectedDifficulty={selectedDifficulty} onSelectDifficulty={onSelectDifficulty}></ClearanceCard>) )}
                </div>
            
                <div className="buttonContainer">
                    <div className="operator-status">
                        <DiamondIcon></DiamondIcon>
                        <div className="operator-text">
                            <h4 className="status-headline">{statusHeadline}</h4>
                            <p className="status-subtext">{statusSubtext}</p>
                        </div>
                    </div>

                    <button
                        type='button'
                        disabled={isLoading}
                        className={error ? 'retry btn' : 'jackIn btn'}
                        onClick={onStartGame}
                    >
                        {error ? '[ RETRY LINK ]' : '[ JACK IN // START RUN ]'}
                        <ArrowUpRightIcon></ArrowUpRightIcon>
                    </button>
            </div>
            </div>

            <ProtocolAccordion></ProtocolAccordion>
        </div>
    )
}

export default JackInScreen