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
            <button onClick={()=>{
                console.log(remembername, ">>>>>", rememberphone, ">>>>>", remembermail, ">>>>>", confirmlock, ">>>>>", confirmlock)
            }}>
                SEND
            </button>
        </div>
        </div>
    )
}