import { WarningCircleIcon, PlusIcon, MinusIcon } from "@phosphor-icons/react";
import { useState } from "react";

function ProtocolAccordion() {
    const [status, setStatus] = useState(false);

    function handleAccordionClick() {
        setStatus(prev => !prev);
    }

    return (
        <div className="protocol-accordion">
            <div className="accordion-header" onClick={handleAccordionClick}>
                <WarningCircleIcon></WarningCircleIcon>
                <p>PROTOCOL RULES</p>
                {status ? <MinusIcon></MinusIcon> : <PlusIcon></PlusIcon>}
            </div>

            {status && 
                <div className="accordion-body">
                    <p>Click each shard once. Grid scrambles after every extraction. Duplicate click triggers ICE countermeasure.</p>
                </div>
            }
        </div>
    )
};

export default ProtocolAccordion;