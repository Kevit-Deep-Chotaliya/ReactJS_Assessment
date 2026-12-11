import { useState } from "react";

const StatusSelection = () => {

    const [status, setStatus] = useState("Pending");

    const handleStatusChange = (e) => {
        setStatus(e.target.value);
    };

    const getMessage = () => {
        if (status === "Pending") {
            return "Your request is currently pending.";
        }
        else if (status === "Approved") {
            return "Your request has been approved.";
        }
        else if (status === "Rejected") {
            return "Your request has been rejected.";
        }
    };

    return (
        <div>
            <h2>3. Select Application Status</h2>

            <select value={status} onChange={handleStatusChange}>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
            </select>

            <p>{getMessage()}</p>
        </div>
    );
};

export default StatusSelection;

