import { ArrowElbowDownRightIcon, ArrowClockwiseIcon } from '@phosphor-icons/react'
import BreachHud from './BreachHud'

function LiveBreachScreen() {


    return(
        <div className="live-breach-screen">
            {/*1. HUD */}
            <BreachHud></BreachHud>
            
            {/*2. Decorative Header */}
            <div className="stream-header">
                <div className="stream-info">
                    <p className="stream-label">
                        <span className="status-dot"></span>
                        LIVE DATA STREAM
                    </p>
                    <span className="stream-instruction">
                        SELECT AN UNEXTRACTED SHARD
                    </span>
                </div>
                <span className="ice-status">ICE: ACTIVE</span>
            </div>

            {/*3. Card Grid */}
            <div className="shard-grid"></div>

            {/*4. Decorative footer */}
            <div className="stream-footer">
                <p className="footer-tagline">
                    <ArrowElbowDownRightIcon></ArrowElbowDownRightIcon>
                    EXTRACT ONCE. REMEMBER ALWAYS
                </p>
                <p className="footer-tagline">
                    GRID RESHUFFLES AFTER EVERY EXTRACTION
                    <ArrowClockwiseIcon></ArrowClockwiseIcon>
                </p>
            </div>
        </div>
    )
}

export default LiveBreachScreen