import type { ClearanceOption, Difficulty } from "../types/game";

interface ClearanceCardProps {
    option: ClearanceOption;
    selectedDifficulty: Difficulty;
    onSelectDifficulty: (diff:Difficulty)=> void;
}

function ClearanceCard({option, selectedDifficulty, onSelectDifficulty}:ClearanceCardProps) {

    return (
        <div id={option.id} 
            className={selectedDifficulty === option.id ? "clearance-card active": "clearance-card"}
            onClick={()=>onSelectDifficulty(option.id)}
            >
            <div className="card-header">
                <span className="ice-lvl">{option.badge}</span>
            </div>
            <h3 className="card-title">{option.title}</h3>
            <p className="shard-number">{option.shardCount} Data Shards</p>
            <p className="card-description">{option.description}</p>
            <div className="divider"></div>
            <div className="card-footer">
                <span className="card-lvl">{option.levelTag}</span>
                <span className="best-score">BEST: </span>
            </div>
        </div>
    )
}

export default ClearanceCard;