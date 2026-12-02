import { useState } from 'react'
/*import './background.css'*/
import broscuta from "../../assets/broscuta.png"
import video1 from "../../assets/video1.png"
import personaje from "../../assets/pers.png"
import video2 from "../../assets/video2.png"

export default function Background( {extended = false} ){
    return (
        <div className="fundal-container">
            <div className="oac1-wrapper">
                <img src={broscuta} />
            </div>
            <div className="selfistick1-wrapper">
                <img src={video1} />
            </div>
            <div className="personaje1-wrapper">
                <img src={personaje} />
            </div>
            { extended && (
                <>
                <div className="oac2-wrapper">
                    <img src={broscuta} />
                </div>
                <div className="selfistick2-wrapper">
                <img src={video2} />
                </div>
                <div className="personaje2-wrapper">
                    <img src={personaje} />
                </div>
                </>
            )}
        </div>
    )
}