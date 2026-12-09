import type { ClearanceOption } from "../types/game";

type ClearanceCardProps = {
    option: ClearanceOption;
}

function ClearanceCard({option}:ClearanceCardProps) {

    return (
        <div className="clearance-card" id={option.id}>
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