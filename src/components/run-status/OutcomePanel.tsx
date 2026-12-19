const outcomeContent = {
    win: {
        header: '// ROOT ACCESS GRANTED //',
        icon: '⌘',
        title: 'SYSTEM BREACHED',
        message: 'The system is yours. Leave no trace.',
        primaryAction: '[ NEXT RUN ]'
    },
    loss: {
        header: '// CRITICAL ERROR: ICE DETECTED //',
        icon: '⚠',
        title: 'FLATLINED',
        message: 'Duplicate memory signature detected. Your neural link has been terminated',
        primaryAction: '[ REBOOT SYSTEM ]'
    }
}

function OutcomePanel() {

    return(
        <div className="outcome-panel">
            <p className="outcome-header"></p>
            
            <div className="outcome-body">
                <span className="outcome-icon"></span>
                <h2 className="outcome-title"></h2>
                <p className="outcome-message"></p>
            </div>

            <div className="outcome-stats">
                <div className="stat-row">
                    <span className="stat-label">SHARDS EXTRACTED</span>
                    <span className="stat-value"></span>
                </div>
                <div className="stat-row">
                    <span className="stat-label">PERSONAL RECORD</span>
                    <span className="stat-value"></span>
                </div>
            </div>

            <div className="outcome-actions">
                <button className="btn-primary"></button>
                <button className="btn-secondary">
                    [ CHANGE CLEARANCE ]
                </button>
            </div>
        </div>
    )
}

export default OutcomePanel;