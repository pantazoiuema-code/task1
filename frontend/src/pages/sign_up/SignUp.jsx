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

    const handleSignUp = async () => {
        if (rememberlock !== confirmlock) {
            alert("Parolele nu coincid!");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fullName: remembername,
                    telephone: rememberphone,
                    email: remembermail,
                    password: rememberlock,
                    confirmPassword: confirmlock,
                }),
            });

            const data = await response.json();
            if (!response.ok) {
                alert(data.message || "Eroare la înregistrare");
                return;
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            alert("Cont creat cu succes!");
        } catch (err) {
            console.error(err);
            alert("Nu s-a putut conecta la server.");
        }
    };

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
            <button onClick={handleSignUp}>
                SIGN UP
            </button>
        </div>
        
    </div>)
}