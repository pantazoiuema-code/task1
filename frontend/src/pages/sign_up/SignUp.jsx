import { useState } from "react"
import "./SignUp.css"
import Liniute from "./input/input.jsx"
import nameImage from "../../assets/person.png"
import phoneImage from "../../assets/phone.png"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"
import logoImage from "../../assets/logo.png"

export default function SignUpPage(){

    const [remembername, setRememberName] = useState()
    const [rememberphone, setRememberPhone] = useState()
    const [remembermail, setRememberMail] = useState()
    const [rememberlock, setRememberLock] =useState()
    const [confirmlock, setConfirmLock] = useState()

    return(<div className='signup-container'>
        
        <div className='title-wrapper'>
            <p>Pregatit sa devii influencer IT?</p>
        </div>
        <div className="inputs-wrapper">
            <Liniute text={'Full Name'} image={nameImage} setThing={setRememberName} />
            <Liniute text={'Telephone'} image={phoneImage} setThing={setRememberPhone} />
            <Liniute text={'E-mail'} image={mailImage} setThing={setRememberMail} />
            <Liniute text={'Password'} image={lockImage} setThing={setRememberLock}/>
            <Liniute text={'Confirm Password'} image={lockImage} setThing={setConfirmLock}/>
        </div>
        <div className="button-wrapper">
            <button onClick={()=>{
                console.log(remembername, ">>>>>", rememberphone, ">>>>>", remembermail, ">>>>>", confirmlock, ">>>>>", confirmlock)
            }}>
                SIGN UP
            </button>
        </div>
        
    </div>)
}