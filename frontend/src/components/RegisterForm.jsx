import { useState } from "react";
import "./RegisterForm.css";
import axios from "axios";

export default function RegisterForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try{

            const response = await axios.post(
                "http://localhost:3000/api/auth/register",
                {
                    name,
                    email,
                    password
                }
            );
            console.log(response.data);
        } catch (error) {

            console.error(error);
            
        }
    };
    return(
        <div className="register-container">
            <h2>ユーザー登録</h2>

            <form onSubmit = {handleRegister}>
                <input
                type="text"
                placeholder="名前"
                value={name}
                onChange={(e) => setName(e.target.value)}
                />

                <input
                type="email"
                placeholder="メールアドレス"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />

                <input
                type="password"
                placeholder="パスワード"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />

                <button type = "submit">
                    登録
                </button>

            </form>

            </div>

    );
}