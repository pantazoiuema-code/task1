import { useSate } from 'react'
import "./HomeNelog.css"
import LogoIT from "../../assets/logo.svg"
import Icons from "../../assets/icons.png"
/*import Background from '../background/background.jsx'*/

export default function Mesaj(){
    return(
    <div className="nelog-page"> 
        {/*<Background extended={true} />*/}
        <div className="start-wrapper">
            <img src={LogoIT} />
            <h1 className="vlog-wrapper">VLOGS</h1>
        </div>

        <div className="mesaj-container">
            <div className="mesaj-wrapper">
                <p>Bine ai venit la platforma de vloguri a departamentului de IT!</p>
            </div>
        </div>
        <div className="icons-wrapper">
            <img src={Icons} />
        </div>
    </div>
    )
}