import ProtocolAccordion from './ProtocolRules';
import { ArrowUpRightIcon, DiamondIcon } from '@phosphor-icons/react'

function JackInScreen (){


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

                <div className="clearance-cards-container" id='clearanceContainer'></div>
            
                <div className="buttonContainer">
                    <div className="operator-status">
                        <DiamondIcon></DiamondIcon>
                        <div className="operator-text">
                            <h4 className="status-headline">NEURAL LINK READY</h4>
                            <p className="status-subtext">Awaiting operator authorization</p>
                        </div>
                    </div>

                    <button>
                        [ JACK IN // START RUN ]
                        <ArrowUpRightIcon></ArrowUpRightIcon>
                    </button>
            </div>
            </div>

            <ProtocolAccordion></ProtocolAccordion>
        </div>
    )
}

export default JackInScreen