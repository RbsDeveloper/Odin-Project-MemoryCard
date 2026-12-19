import OutcomePanel from "./OutcomePanel";

function RunStatusScreen() {

    return (
        <div className="outer-wrapper run-status-screen">
            <div className="status-screen-header">
                <p className="status-eyebrow">// TERMINAL OUTCOMES // UI DIAGNOSTICS</p>
                <h1 className="status-heading">END OF THE LINE.</h1>
                <p className="status-subheading">Neural link disconnected. Awaiting next directive.</p>
            </div>
            
            <OutcomePanel></OutcomePanel>
        </div>
    )
}

export default RunStatusScreen;