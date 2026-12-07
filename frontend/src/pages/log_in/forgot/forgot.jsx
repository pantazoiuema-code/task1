import { useState } from "react";
import './forgot.css'
import mailImage from "../../../assets/mail.png"
import Liniute from "../date/date.jsx";

export default function Upsi(){

const[mail,setMail] = useState()

    return(
        <div className="ups-container">
            <div className="title-wrapper">
                <p>Forgot password</p>
            </div>

            <div>
                <Liniute text="E-mail" type="email" image={mailImage} setThing={setMail} />
            </div>

            <div className="button-wrapper">
                <button onClick={() => {
                    if (!mail) {
                        alert("Introdu adresa de e-mail!");
                        return;
                    }
                    alert(`Un link de resetare a parolei a fost trimis la ${mail}!`);
                }}>
                    SEND
                </button>
            </div>  
        </div>
    )
}