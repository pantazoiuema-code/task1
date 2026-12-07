import { useState } from "react";
import './login.css'
import Liniute from "./date/date.jsx";
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"

export default function LoginPage({ onLogin, setCurrentPage }){

    const[checkmail,setCheckMail] = useState()
    const[checkpass,setCheckPass] = useState()

    const handleLogin = async () => {
    try {
        const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: checkmail,
            password: checkpass,
        }),
        });

        const data = await response.json();
        if (!response.ok) {
        alert(data.message || "Date incorecte");
        return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        if (onLogin) onLogin();
    } catch (err) {
        console.error(err);
        alert("Nu s-a putut conecta la server.");
    }
    };

    return(
    <div className="login-container">

        <div className="title-wrapper">
            <p>Bine ai revenit<br/>influencer IT!</p>
        </div>

        <div className="date-wrapper">
            <Liniute text={'E-mail'} image={mailImage} setThing={setCheckMail} />
            <Liniute text={'Password'} image={lockImage} setThing={setCheckPass}/>
        </div>

        <div className="botton-wrapper">
             <button onClick={handleLogin}>
                LOG IN
            </button>
        </div>

        <div className="ups-wrapper">
            <a 
                href="#forgot" 
                onClick={(e) => {
                    e.preventDefault();
                    if (setCurrentPage) setCurrentPage('forgot');
                }}
            >
                Forgot password
            </a>
        </div>

        <div className="singin-wrapper">
            <p>
                No account? Press here to{" "}
                <a 
                    href="#singup" 
                    onClick={(e) => {
                        e.preventDefault();
                        if (setCurrentPage) setCurrentPage('register'); 
                    }}
                >
                    sing in
                </a>.
            </p>
        </div>
    </div>
    )
}