function BreachHud() {

    return (
        <div className="breach-hud">
            {/*1. session info */}
            <div className="hud-session">
                <div className="hud-controls">
                    <span className="hud-clearance">CLEARANCE: </span>
                    <button className="abort-btn" type="button">[ ABORT RUN ]</button>
                </div>
                <p className="hud-status-text">HACKIING IN PROGRESS<span className="status-text-accent">_</span></p>
            </div>

            {/*2. session progress */}
            <div className="hud-progress">
                <div className="progress-header">
                    <span className="progress-label">BREACH PROGRESS</span>
                    <span className="progress-count">
                        SHARDS
                    </span>
                </div>
                <div className="progress-bar-track">
                </div>
            </div>

            {/*3. session score */}
            <div className="hud-score">
                <div className="score-block">
                    <span className="score-label">CURRENT SCORE</span>
                    <div className="points">
                        <span className="score-value"></span>
                        <span className="pts">pts</span>
                    </div>
                </div>
                <div className="score-block">
                    <span className="score-label">BEST SCORE</span>
                    <div className="points">
                        <span className="score-value"></span>
                        <span className="pts">pts</span>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default BreachHud;