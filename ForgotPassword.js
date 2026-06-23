import React, { useState } from "react";
import API from "../api";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");

    const submit = async () => {
        const res = await API.post("/auth/forgot-password", { email });
        alert(res.data); // shows reset link
    };

    return (
        <div>
            <h2>Forgot Password</h2>
            <input placeholder="Email"
                onChange={e=>setEmail(e.target.value)} />
            <button onClick={submit}>Send Reset Link</button>
        </div>
    );
}