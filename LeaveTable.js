import { Button } from "@mui/material";
import API from "../api";

export default function LeaveTable({ leaves, refresh }) {

    const cancel = async (id) => {
        await API.delete(`/leave/${id}`);
        refresh();
    };

    return (
        <div>
            {leaves.map(l => (
                <div key={l._id}>
                    {l.type} - {l.status}

                    {l.status === "pending" && (
                        <Button onClick={()=>cancel(l._id)}>
                            Cancel
                        </Button>
                    )}
                </div>
            ))}
        </div>
    );
}