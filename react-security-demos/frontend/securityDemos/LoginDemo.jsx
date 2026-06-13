/**************************************************
 * Security Demo - Login
 * 
 * - Displays the user login form
 * - Stores username and passwords input by users
 * - If they match, user is logged in
 * - If they don't match, an error is shown
 **************************************************/

import { useState } from "react";
import { demoUsers } from "./demoUsers";

function LoginDemo({ setCurrentUser }) {
    const [username, setUsername] = useState("customer");
    const [password, setPassword] = useState("customer123");
    const [error, setError] = useState("");

    function handleLogin(event) {
        event.preventDefault();

        const foundUser = demoUsers.find(
            (user) => user.username === username && user.password === password
        );

        if (!foundUser) {
            setError("Invalid username or password");
            return;
        }

        /* Tells authorization demo who is logged in */
        setCurrentUser(foundUser);
        setError("");
    }

    return (
        <div>
            <h2>Login Demo</h2>

            
            <form onSubmit={handleLogin}>
                <div style={{ marginBottom: "10px" }}>
                    <label>Username: </label>
                    <input
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                    />
                </div>

                <div style={{ marginBottom: "10px" }}>
                    <label>Password: </label>
                    <input
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                </div>

                <button type="submit" style={{ marginBottom: "15px" }}>Login</button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <p style={{ marginBottom: "10px" }}>(Try customer/customer123 or admin/admin123)</p>
        </div>
    );
}

export default LoginDemo;