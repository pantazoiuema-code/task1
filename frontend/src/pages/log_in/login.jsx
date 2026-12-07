import { useState } from "react";
import './login.css'
import Liniute from "./date/date.jsx";
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"

export default function LoginPage(){

    const[checkmail,setCheckMail] = useState()
    const[checkpass,setCheckPass] = useState()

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
             <button onClick={()=>{
                console.log(checkmail, '>>>', checkpass)
                if (onLogin) onLogin();
            }}>
                LOG IN
            </button>
        </div>

        <div className="ups-wrapper">
            <a href="#forgot">Forgot password</a>
        </div>

        <div className="singin-wrapper">
            <p>No account? Press here to <a href="#singup">sing in</a>.</p>
        </div>
    </div>
    )
}