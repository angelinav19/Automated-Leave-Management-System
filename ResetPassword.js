import React, { useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

export default function ResetPassword() {
    const { token } = useParams();
    const [password, setPassword] = useState("");

    const reset = async () => {
        await API.post(`/auth/reset-password/${token}`, { password });
        alert("Password reset success");
        window.location = "/";
    };

    return (
        <div>
            <h2>Reset Password</h2>
            <input type="password"
                placeholder="New Password"
                onChange={e=>setPassword(e.target.value)} />
            <button onClick={reset}>Reset</button>
        </div>
    );
}