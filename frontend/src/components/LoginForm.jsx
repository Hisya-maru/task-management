import { useState } from "react";
import "./LoginForm.css";
import ErrorMessage from "./ErrorMessage";
import axios from "axios";

export default function LoginForm({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try{
            const response =await axios.post(
                "http://localhost:3000/api/auth/login",
                {
                    email,
                    password
                }
            );

            onLogin();

            console.log(response.data);

            localStorage.setItem(
                "token",
                response.data.token
            );

            setError("");

        }catch (error) {
            console.error(error);

            setError(
                error.response?.data?.error ||
                "ログインに失敗しました。"
            );
        }
               
    };
    return (
        <div className="login-container">

            <h2>ログイン</h2>

            <ErrorMessage message ={error} />

            <form onSubmit={handleLogin}>
                <input
                type="email"
                placeholder="メールアドレス"
                value={email}
                onChange={(e) =>
                    setEmail(e.target.value)}
                    />

                    <input
                    type="password"
                    placeholder="パスワード"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)}
                        />

                        <button type="submit">
                            ログイン
                        </button>
                </form>
        </div>
    );
}