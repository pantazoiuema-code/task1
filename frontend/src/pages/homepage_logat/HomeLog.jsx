import { useState } from 'react'
import "./HomeLog.css"
import LogoIT from "../../assets/logo.svg"
import Icons from "../../assets/icons.png"
/*import Background from '../background/background.jsx'*/

export default function Mesaj(){
    return(
    <div className="log-page"> 
        {/*<Background extended={true} />*/}
        <div className="start-wrapper">
            <img src={LogoIT} />
            <h1 className="vlog-wrapper">VLOGS</h1>
        </div>

        <div className="mesaj-container">
            <div className="mesaj-wrapper">
                <p>Ai intrat in cont! Hatz cu vlog</p>
            </div>
        </div>
        <div className="icons-wrapper">
            <img src={Icons} />
        </div>
    </div>
    )
}